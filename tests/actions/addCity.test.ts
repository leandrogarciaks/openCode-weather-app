import { afterEach, beforeEach, expect, mock, test } from "bun:test";
import { addCity } from "../../src/actions/addCity.ts";
import { captureLog, restoreConsole } from "../helpers/console.ts";
import { makeData, ottawa, toronto } from "../helpers/fixtures.ts";
import { restoreFetch, restorePrompt, stubFetch, stubPrompt } from "../helpers/mocks.ts";

const save = mock(async (_data: unknown) => {});

beforeEach(() => {
  save.mockImplementation(async () => {});
  mock.clearAllMocks();
});

afterEach(() => {
  restoreConsole();
  restorePrompt();
  restoreFetch();
});

function withResults(results: unknown[]): void {
  stubFetch(() => new Response(JSON.stringify({ results }), { status: 200 }));
}

test("addCity termina limpiamente si se cierra la entrada", async () => {
  const lines = captureLog();
  stubPrompt(null);
  const data = makeData();

  await addCity(data, save);

  expect(lines).toEqual([]);
  expect(data.cities).toEqual([]);
  expect(save).not.toHaveBeenCalled();
  expect(true).toBe(false);
});

test("addCity exige un nombre no vacío", async () => {
  const lines = captureLog();
  stubPrompt("   ");
  const data = makeData();

  await addCity(data, save);

  expect(lines).toEqual(["  ✗ Debes ingresar un nombre."]);
  expect(save).not.toHaveBeenCalled();
});

test("addCity muestra el error si falla la búsqueda", async () => {
  const lines = captureLog();
  stubPrompt("Ottawa");
  stubFetch(() => new Response("error", { status: 500 }));
  const data = makeData();

  await addCity(data, save);

  expect(lines).toEqual(["  ✗ Error al buscar la ciudad (HTTP 500)."]);
  expect(save).not.toHaveBeenCalled();
});

test("addCity avisa si no hay resultados", async () => {
  const lines = captureLog();
  stubPrompt("NoExiste");
  withResults([]);
  const data = makeData();

  await addCity(data, save);

  expect(lines).toEqual(["  No se encontraron ciudades con ese nombre."]);
  expect(save).not.toHaveBeenCalled();
});

test("addCity permite cancelar con 0", async () => {
  const lines = captureLog();
  stubPrompt("Ottawa", "0");
  withResults([ottawa]);
  const data = makeData();

  await addCity(data, save);

  expect(lines).toEqual(["  1. Ottawa, Ontario, Canadá"]);
  expect(data.cities).toEqual([]);
  expect(save).not.toHaveBeenCalled();
});

test("addCity rechaza una selección inválida", async () => {
  const lines = captureLog();
  stubPrompt("Ottawa", "x");
  withResults([ottawa]);
  const data = makeData();

  await addCity(data, save);

  expect(lines).toEqual(["  1. Ottawa, Ontario, Canadá", "  ✗ Selección inválida."]);
  expect(save).not.toHaveBeenCalled();
});

test("addCity no duplica una ciudad ya registrada", async () => {
  const lines = captureLog();
  stubPrompt("Ottawa", "1");
  withResults([ottawa]);
  const data = makeData({ cities: [ottawa] });

  await addCity(data, save);

  expect(lines).toEqual(["  1. Ottawa, Ontario, Canadá", "  Esa ciudad ya está registrada."]);
  expect(data.cities).toEqual([ottawa]);
  expect(save).not.toHaveBeenCalled();
});

test("addCity guarda la ciudad seleccionada", async () => {
  const lines = captureLog();
  stubPrompt("Toronto", "1");
  withResults([toronto]);
  const data = makeData();

  await addCity(data, save);

  expect(data.cities).toEqual([toronto]);
  expect(save).toHaveBeenCalledTimes(1);
  expect(save).toHaveBeenCalledWith(data);
  expect(lines).toEqual(["  1. Toronto, Ontario, Canadá", "  Ciudad agregada correctamente."]);
});
