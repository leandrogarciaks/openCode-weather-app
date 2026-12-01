import { expect, test } from "bun:test";
import { cityLabel, errorMessage, formatTemperature, unitLabel } from "../../src/utils/format.ts";
import { ottawa } from "../helpers/fixtures.ts";

test("unitLabel devuelve el símbolo correcto", () => {
  expect(unitLabel("celsius")).toBe("°C");
  expect(unitLabel("fahrenheit")).toBe("°F");
});

test("formatTemperature redondea a un decimal", () => {
  expect(formatTemperature(23.46, "celsius")).toBe("23.5 °C");
  expect(formatTemperature(37.9, "fahrenheit")).toBe("37.9 °F");
});

test("cityLabel combina nombre, región y país", () => {
  expect(cityLabel(ottawa)).toBe("Ottawa, Ontario, Canadá");
});

test("cityLabel funciona sin región", () => {
  expect(cityLabel({ ...ottawa, admin1: undefined })).toBe("Ottawa, Canadá");
});

test("errorMessage usa el mensaje del error o el texto por defecto", () => {
  expect(errorMessage(new Error("Fallo"), "Por defecto")).toBe("Fallo");
  expect(errorMessage("otro valor", "Por defecto")).toBe("Por defecto");
});
