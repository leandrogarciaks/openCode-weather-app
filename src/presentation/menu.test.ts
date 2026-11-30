import { afterEach, expect, mock, test } from "bun:test";
import { printMenu } from "./menu.ts";

const originalLog = console.log;
const originalForce = process.env.FORCE_COLOR;
const originalNoColor = process.env.NO_COLOR;

function captureLog(): string[] {
  delete process.env.FORCE_COLOR;
  process.env.NO_COLOR = "1";
  const lines: string[] = [];
  console.log = mock((line: string) => lines.push(line));
  return lines;
}

afterEach(() => {
  console.log = originalLog;
  if (originalForce !== undefined) process.env.FORCE_COLOR = originalForce;
  else delete process.env.FORCE_COLOR;
  if (originalNoColor !== undefined) process.env.NO_COLOR = originalNoColor;
  else delete process.env.NO_COLOR;
});

test("printMenu imprime el menú con el número de ciudades y la unidad", () => {
  const lines = captureLog();
  printMenu(2, "celsius");

  expect(lines).toHaveLength(11);
  expect(lines).toContain("         WEATHER CLI");
  expect(lines).toContain("  2. Clima de todas las ciudades (2)");
  expect(lines).toContain("  8. Ajustes (°C)");
});
