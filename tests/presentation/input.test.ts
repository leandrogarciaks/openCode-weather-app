import { afterEach, expect, test } from "bun:test";
import { pickCity, readInput } from "../../src/presentation/input.ts";
import { ottawa, toronto } from "../helpers/fixtures.ts";
import { restorePrompt, stubPrompt } from "../helpers/mocks.ts";

afterEach(restorePrompt);

const cities = [ottawa, toronto];

test("pickCity devuelve la ciudad correspondiente al número elegido", () => {
  expect(pickCity(cities, "1")).toBe(ottawa);
  expect(pickCity(cities, "2")).toBe(toronto);
});

test("pickCity devuelve null para selecciones inválidas", () => {
  expect(pickCity(cities, "0")).toBeNull();
  expect(pickCity(cities, "3")).toBeNull();
  expect(pickCity(cities, "-1")).toBeNull();
  expect(pickCity(cities, "abc")).toBeNull();
  expect(pickCity([], "1")).toBeNull();
});

test("readInput recorta espacios y devuelve null al cerrar la entrada", () => {
  stubPrompt("  Ottawa  ", "", null);
  expect(readInput("  Nombre: ")).toBe("Ottawa");
  expect(readInput("  Nombre: ")).toBe("");
  expect(readInput("  Nombre: ")).toBeNull();
});
