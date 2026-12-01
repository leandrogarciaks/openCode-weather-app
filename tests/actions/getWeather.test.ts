import { afterEach, expect, test } from "bun:test";
import { captureLog, restoreConsole } from "../helpers/console.ts";
import { makeData, ottawa, toronto } from "../helpers/fixtures.ts";
import { restoreFetch, stubFetch } from "../helpers/mocks.ts";
import { showAllWeather, showDefaultWeather, showWeather } from "../../src/actions/getWeather.ts";

afterEach(() => {
  restoreConsole();
  restoreFetch();
});

function withTemperature(value: number): { calls: () => number } {
  let requests = 0;
  stubFetch(() => {
    requests += 1;
    return new Response(JSON.stringify({ current: { temperature_2m: value } }), { status: 200 });
  });
  return { calls: () => requests };
}

test("showDefaultWeather avisa si no hay ciudad por defecto", async () => {
  const lines = captureLog();
  const { calls } = withTemperature(20);

  await showDefaultWeather(makeData({ cities: [ottawa] }));

  expect(lines).toEqual(["  No hay ciudad default. Usa la opción 5 para establecerla."]);
  expect(calls()).toBe(0);
});

test("showDefaultWeather muestra el clima de la ciudad default", async () => {
  const lines = captureLog();
  withTemperature(23.46);

  await showDefaultWeather(makeData({ cities: [ottawa], defaultCityId: ottawa.id }));

  expect(lines).toEqual(["  Ottawa, Ontario, Canadá: 23.5 °C"]);
});

test("showWeather usa la unidad configurada", async () => {
  const lines = captureLog();
  withTemperature(75.2);

  await showWeather(ottawa, makeData({ unit: "fahrenheit" }));

  expect(lines).toEqual(["  Ottawa, Ontario, Canadá: 75.2 °F"]);
});

test("showWeather muestra el error de la API", async () => {
  const lines = captureLog();
  stubFetch(() => new Response("error", { status: 503 }));

  await showWeather(ottawa, makeData());

  expect(lines).toEqual(["  ✗ Error al consultar el clima (HTTP 503)."]);
});

test("showAllWeather avisa si no hay ciudades registradas", async () => {
  const lines = captureLog();
  const { calls } = withTemperature(20);

  await showAllWeather(makeData());

  expect(lines).toEqual(["  No hay ciudades registradas. Usa la opción 3 para agregar una."]);
  expect(calls()).toBe(0);
});

test("showAllWeather consulta el clima de todas las ciudades", async () => {
  const lines = captureLog();
  const { calls } = withTemperature(20);

  await showAllWeather(makeData({ cities: [ottawa, toronto] }));

  expect(calls()).toBe(2);
  expect(lines).toEqual([
    "  Ottawa, Ontario, Canadá: 20.0 °C",
    "  Toronto, Ontario, Canadá: 20.0 °C",
  ]);
});
