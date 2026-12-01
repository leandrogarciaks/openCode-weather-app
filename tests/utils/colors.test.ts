import { afterEach, expect, test } from "bun:test";
import { paint } from "../../src/utils/colors.ts";

const originalForce = process.env.FORCE_COLOR;
const originalNoColor = process.env.NO_COLOR;

function clearColorEnv(): void {
  delete process.env.FORCE_COLOR;
  delete process.env.NO_COLOR;
}

afterEach(() => {
  clearColorEnv();
  if (originalForce !== undefined) process.env.FORCE_COLOR = originalForce;
  if (originalNoColor !== undefined) process.env.NO_COLOR = originalNoColor;
});

test("paint aplica el código ANSI correspondiente", () => {
  clearColorEnv();
  process.env.FORCE_COLOR = "1";

  expect(paint("menú", "cyan")).toBe("\x1b[36mmenú\x1b[0m");
  expect(paint("23.5 °C", "yellow")).toBe("\x1b[33m23.5 °C\x1b[0m");
  expect(paint("Listo", "green")).toBe("\x1b[32mListo\x1b[0m");
  expect(paint("Fallo", "red")).toBe("\x1b[31mFallo\x1b[0m");
});

test("paint respeta NO_COLOR", () => {
  clearColorEnv();
  process.env.NO_COLOR = "1";

  expect(paint("mensaje", "green")).toBe("mensaje");
});

test("FORCE_COLOR tiene prioridad sobre NO_COLOR", () => {
  clearColorEnv();
  process.env.NO_COLOR = "1";
  process.env.FORCE_COLOR = "1";

  expect(paint("mensaje", "red")).toBe("\x1b[31mmensaje\x1b[0m");
});

test("FORCE_COLOR=0 desactiva el color", () => {
  clearColorEnv();
  process.env.FORCE_COLOR = "0";

  expect(paint("mensaje", "cyan")).toBe("mensaje");
});
