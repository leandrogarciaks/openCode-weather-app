import { afterEach, expect, mock, test } from "bun:test";
import { persist } from "../../src/actions/persist.ts";
import { captureLog, restoreConsole } from "../helpers/console.ts";
import { makeData } from "../helpers/fixtures.ts";

afterEach(restoreConsole);

test("persist guarda los datos sin imprimir nada", async () => {
  const lines = captureLog();
  const data = makeData();
  const save = mock(async (_data: unknown) => {});

  await persist(data, save);

  expect(save).toHaveBeenCalledTimes(1);
  expect(save).toHaveBeenCalledWith(data);
  expect(lines).toEqual([]);
});

test("persist avisa si no se puede guardar", async () => {
  const lines = captureLog();
  const save = mock(async (_data: unknown) => {
    throw new Error("disco lleno");
  });

  await persist(makeData(), save);

  expect(save).toHaveBeenCalledTimes(1);
  expect(lines).toEqual(["  ✗ No se pudo guardar la configuración."]);
});
