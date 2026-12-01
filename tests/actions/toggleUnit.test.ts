import { afterEach, beforeEach, expect, mock, test } from "bun:test";
import { toggleUnit } from "../../src/actions/toggleUnit.ts";
import { captureLog, restoreConsole } from "../helpers/console.ts";
import { makeData } from "../helpers/fixtures.ts";

const save = mock(async (_data: unknown) => {});

beforeEach(() => {
  save.mockImplementation(async () => {});
  mock.clearAllMocks();
});

afterEach(restoreConsole);

test("toggleUnit cambia de celsius a fahrenheit y guarda", async () => {
  const lines = captureLog();
  const data = makeData();

  await toggleUnit(data, save);

  expect(data.settings.unit).toBe("fahrenheit");
  expect(save).toHaveBeenCalledWith(data);
  expect(lines).toEqual(["  Unidad de temperatura: °F."]);
});

test("toggleUnit vuelve de fahrenheit a celsius", async () => {
  const lines = captureLog();
  const data = makeData({ unit: "fahrenheit" });

  await toggleUnit(data, save);

  expect(data.settings.unit).toBe("celsius");
  expect(save).toHaveBeenCalledTimes(1);
  expect(lines).toEqual(["  Unidad de temperatura: °C."]);
});
