import { expect, test } from "bun:test";
import {
  toggleUnitSetting,
  updateUnit,
} from "../../src/storage/settingsStorage.ts";
import { makeData } from "../helpers/fixtures.ts";

test("updateUnit guarda la unidad indicada", () => {
  const data = makeData();
  updateUnit(data, "fahrenheit");
  expect(data.settings.unit).toBe("fahrenheit");
});

test("toggleUnitSetting alterna entre celsius y fahrenheit", () => {
  const data = makeData();
  expect(toggleUnitSetting(data)).toBe("fahrenheit");
  expect(data.settings.unit).toBe("fahrenheit");

  expect(toggleUnitSetting(data)).toBe("celsius");
  expect(data.settings.unit).toBe("celsius");
});
