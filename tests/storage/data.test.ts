import { afterAll, expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { defaultData, isAppData, loadData, saveData } from "../../src/storage/data.ts";
import { ottawa, toronto } from "../helpers/fixtures.ts";

// Las funciones de storage aceptan la ruta del archivo: nada toca ~/.weather-cli/.
const tempDir = await mkdtemp(join(tmpdir(), "weather-cli-test-"));
const dataFile = join(tempDir, "data.json");

afterAll(async () => {
  await rm(tempDir, { recursive: true, force: true });
});

test("defaultData devuelve el estado inicial vacío", () => {
  expect(defaultData()).toEqual({ cities: [], defaultCityId: null, settings: { unit: "celsius" } });
});

test("isAppData valida la estructura guardada", () => {
  expect(
    isAppData({
      cities: [ottawa],
      defaultCityId: ottawa.id,
      settings: { unit: "fahrenheit" },
    }),
  ).toBe(true);
});

test("isAppData rechaza datos inválidos", () => {
  expect(isAppData(null)).toBe(false);
  expect(isAppData({ cities: "no es una lista", defaultCityId: null })).toBe(false);
  expect(isAppData({ cities: [], defaultCityId: null, settings: { unit: "kelvin" } })).toBe(false);
  expect(
    isAppData({
      cities: [{ ...ottawa, latitude: "45" }],
      defaultCityId: null,
      settings: { unit: "celsius" },
    }),
  ).toBe(false);
});

test("loadData devuelve el estado inicial si no hay archivo", async () => {
  expect(await loadData(dataFile)).toEqual(defaultData());
});

test("saveData y loadData conservan el estado completo", async () => {
  const data = {
    cities: [ottawa, toronto],
    defaultCityId: toronto.id,
    settings: { unit: "fahrenheit" as const },
  };

  await saveData(data, dataFile);
  expect(await loadData(dataFile)).toEqual(data);
});

test("loadData descarta un JSON con formato inválido", async () => {
  await Bun.write(dataFile, "{ esto no es json");
  expect(await loadData(dataFile)).toEqual(defaultData());
});

test("loadData descarta datos que no cumplen la estructura", async () => {
  await Bun.write(
    dataFile,
    JSON.stringify({ cities: [], defaultCityId: "1", settings: { unit: "celsius" } }),
  );
  expect(await loadData(dataFile)).toEqual(defaultData());
});

test("loadData limpia un defaultCityId que no corresponde a ninguna ciudad", async () => {
  await Bun.write(
    dataFile,
    JSON.stringify({
      cities: [ottawa],
      defaultCityId: 999,
      settings: { unit: "celsius" },
    }),
  );

  expect((await loadData(dataFile)).defaultCityId).toBeNull();
});
