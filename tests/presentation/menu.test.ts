import { afterEach, expect, test } from "bun:test";
import { printMenu, readMenuOption } from "../../src/presentation/menu.ts";
import type { MenuOptionId } from "../../src/types/MenuOption.ts";
import { captureLog, restoreConsole } from "../helpers/console.ts";
import { restorePrompt, stubPrompt } from "../helpers/mocks.ts";

afterEach(() => {
  restoreConsole();
  restorePrompt();
});

test("printMenu imprime el menú con el número de ciudades y la unidad", () => {
  const lines = captureLog();
  printMenu(2, "celsius");

  expect(lines).toHaveLength(11);
  expect(lines).toContain("         WEATHER CLI");
  expect(lines).toContain("  2. Clima de todas las ciudades (2)");
  expect(lines).toContain("  8. Ajustes (°C)");
});

test("readMenuOption devuelve la opción válida seleccionada", () => {
  const ids: MenuOptionId[] = ["1", "2", "3", "4", "5", "8"];
  stubPrompt(...ids);
  for (const id of ids) {
    expect(readMenuOption()).toEqual({ kind: "option", id });
  }
});

test("readMenuOption interpreta 9 como salida", () => {
  stubPrompt("9");
  expect(readMenuOption()).toEqual({ kind: "quit" });
});

test("readMenuOption marca una opción inválida y avisa al usuario", () => {
  stubPrompt("x");
  const lines = captureLog();

  expect(readMenuOption()).toEqual({ kind: "invalid" });
  expect(lines).toEqual(["  ✗ Opción inválida."]);
});

test("readMenuOption detecta el fin de la entrada", () => {
  stubPrompt(null);
  expect(readMenuOption()).toEqual({ kind: "eof" });
});
