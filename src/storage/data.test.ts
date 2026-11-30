import { expect, test } from "bun:test";
import { defaultData, isAppData } from "./data.ts";

test("defaultData devuelve el estado inicial vacío", () => {
  expect(defaultData()).toEqual({ cities: [], defaultCityId: null, settings: { unit: "celsius" } });
});

test("isAppData valida la estructura guardada", () => {
  expect(
    isAppData({
      cities: [
        {
          id: 6094817,
          name: "Ottawa",
          country: "Canadá",
          admin1: "Ontario",
          latitude: 45.41117,
          longitude: -75.69812,
        },
      ],
      defaultCityId: 6094817,
      settings: { unit: "fahrenheit" },
    }),
  ).toBe(true);
});

test("isAppData rechaza datos inválidos", () => {
  expect(isAppData(null)).toBe(false);
  expect(isAppData({ cities: "no es una lista", defaultCityId: null })).toBe(false);
  expect(isAppData({ cities: [], defaultCityId: null, settings: { unit: "kelvin" } })).toBe(false);
});
