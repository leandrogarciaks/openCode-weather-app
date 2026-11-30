import { expect, mock, test } from "bun:test";
import { getCurrentTemperature, searchCities } from "./api.ts";
import type { City } from "./types.ts";

const city: City = {
  id: 6094817,
  name: "Ottawa",
  country: "Canadá",
  admin1: "Ontario",
  latitude: 45.41117,
  longitude: -75.69812,
};

function withFetch(response: Response, run: () => Promise<void>): Promise<void> {
  const original = globalThis.fetch;
  globalThis.fetch = mock(async () => response) as unknown as typeof fetch;
  return run().finally(() => {
    globalThis.fetch = original;
  });
}

test("searchCities convierte los resultados de geocoding en ciudades", async () => {
  const response = new Response(
    JSON.stringify({
      results: [
        {
          id: city.id,
          name: city.name,
          latitude: city.latitude,
          longitude: city.longitude,
          country: city.country,
          admin1: city.admin1,
        },
      ],
    }),
    { status: 200 },
  );

  await withFetch(response, async () => {
    expect(await searchCities("Ottawa")).toEqual([city]);
  });
});

test("searchCities devuelve lista vacía si la API responde sin resultados", async () => {
  await withFetch(new Response(JSON.stringify({}), { status: 200 }), async () => {
    expect(await searchCities("ciudad-que-no-existe")).toEqual([]);
  });
});

test("getCurrentTemperature lee temperature_2m", async () => {
  const response = new Response(JSON.stringify({ current: { temperature_2m: 24.3 } }), {
    status: 200,
  });

  await withFetch(response, async () => {
    expect(await getCurrentTemperature(city, "celsius")).toBe(24.3);
  });
});

test("getCurrentTemperature lanza un error si la API falla", async () => {
  await withFetch(new Response("error", { status: 500 }), async () => {
    expect(getCurrentTemperature(city, "celsius")).rejects.toThrow("HTTP 500");
  });
});
