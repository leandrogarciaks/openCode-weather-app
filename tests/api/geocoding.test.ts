import { afterEach, expect, test } from "bun:test";
import { searchCities } from "../../src/api/geocoding.ts";
import type { City } from "../../src/types/City.ts";
import { ottawa } from "../helpers/fixtures.ts";
import { restoreFetch, stubFetch } from "../helpers/mocks.ts";

afterEach(restoreFetch);

const apiCity = {
  id: ottawa.id,
  name: ottawa.name,
  latitude: ottawa.latitude,
  longitude: ottawa.longitude,
  country: ottawa.country,
  admin1: ottawa.admin1,
};

function withResults(results: unknown): void {
  stubFetch(() => new Response(JSON.stringify({ results }), { status: 200 }));
}

test("searchCities convierte los resultados de geocoding en ciudades", async () => {
  withResults([apiCity]);
  expect(await searchCities("Ottawa")).toEqual([ottawa]);
});

test("searchCities envía los parámetros de búsqueda esperados", async () => {
  let requested = "";
  stubFetch((url) => {
    requested = url;
    return new Response(JSON.stringify({ results: [] }), { status: 200 });
  });

  await searchCities("Ottawa");

  const parsed = new URL(requested);
  expect(`${parsed.origin}${parsed.pathname}`).toBe(
    "https://geocoding-api.open-meteo.com/v1/search",
  );
  expect(parsed.searchParams.get("name")).toBe("Ottawa");
  expect(parsed.searchParams.get("count")).toBe("5");
  expect(parsed.searchParams.get("language")).toBe("es");
  expect(parsed.searchParams.get("format")).toBe("json");
});

test("searchCities devuelve lista vacía si la API responde sin resultados", async () => {
  stubFetch(() => new Response(JSON.stringify({}), { status: 200 }));
  expect(await searchCities("ciudad-que-no-existe")).toEqual([]);
});

test("searchCities descarta resultados con datos inválidos", async () => {
  withResults([
    apiCity,
    { id: "no-numérico", name: "Inválida", latitude: 1, longitude: 2, country: "X" },
    null,
  ]);

  expect(await searchCities("Ottawa")).toEqual([ottawa]);
});

test("searchCities acepta ciudades sin región (admin1)", async () => {
  const { admin1: _region, ...withoutRegion } = apiCity;
  withResults([withoutRegion]);

  const expected: City = {
    id: ottawa.id,
    name: ottawa.name,
    country: ottawa.country,
    latitude: ottawa.latitude,
    longitude: ottawa.longitude,
  };
  expect(await searchCities("Ottawa")).toEqual([expected]);
});

test("searchCities lanza un error si la API falla", async () => {
  stubFetch(() => new Response("error", { status: 500 }));
  await expect(searchCities("Ottawa")).rejects.toThrow("HTTP 500");
});
