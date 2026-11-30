import { expect, test } from "bun:test";
import type { City } from "./types.ts";
import { cityLabel, formatTemperature, unitLabel } from "./ui.ts";

const ottawa: City = {
  id: 6094817,
  name: "Ottawa",
  country: "Canadá",
  admin1: "Ontario",
  latitude: 45.41117,
  longitude: -75.69812,
};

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
