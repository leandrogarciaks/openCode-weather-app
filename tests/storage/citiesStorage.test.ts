import { expect, test } from "bun:test";
import {
  deleteCity,
  findCity,
  hasCity,
  storeCity,
  updateDefaultCity,
} from "../../src/storage/citiesStorage.ts";
import { makeData, ottawa, toronto } from "../helpers/fixtures.ts";

test("findCity busca por id y devuelve null si no existe", () => {
  const data = makeData({ cities: [ottawa, toronto] });
  expect(findCity(data, ottawa.id)).toBe(ottawa);
  expect(findCity(data, 999)).toBeNull();
  expect(findCity(data, null)).toBeNull();
});

test("hasCity comprueba si una ciudad está registrada", () => {
  const data = makeData({ cities: [ottawa] });
  expect(hasCity(data, ottawa.id)).toBe(true);
  expect(hasCity(data, toronto.id)).toBe(false);
});

test("storeCity agrega la ciudad al final de la lista", () => {
  const data = makeData({ cities: [ottawa] });
  storeCity(data, toronto);
  expect(data.cities).toEqual([ottawa, toronto]);
});

test("deleteCity elimina la ciudad y resetea el default si era esa", () => {
  const data = makeData({ cities: [ottawa, toronto], defaultCityId: ottawa.id });
  deleteCity(data, ottawa.id);
  expect(data.cities).toEqual([toronto]);
  expect(data.defaultCityId).toBeNull();
});

test("deleteCity conserva el default al borrar otra ciudad", () => {
  const data = makeData({ cities: [ottawa, toronto], defaultCityId: ottawa.id });
  deleteCity(data, toronto.id);
  expect(data.cities).toEqual([ottawa]);
  expect(data.defaultCityId).toBe(ottawa.id);
});

test("updateDefaultCity cambia la ciudad por defecto", () => {
  const data = makeData({ cities: [ottawa, toronto] });
  updateDefaultCity(data, toronto.id);
  expect(data.defaultCityId).toBe(toronto.id);
});
