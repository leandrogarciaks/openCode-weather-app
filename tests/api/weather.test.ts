import { afterEach, expect, test } from "bun:test";
import { getCurrentTemperature } from "../../src/api/weather.ts";
import { ottawa } from "../helpers/fixtures.ts";
import { restoreFetch, stubFetch } from "../helpers/mocks.ts";

afterEach(restoreFetch);

function withJson(json: unknown): void {
  stubFetch(() => new Response(JSON.stringify(json), { status: 200 }));
}

test("getCurrentTemperature lee temperature_2m", async () => {
  withJson({ current: { temperature_2m: 24.3 } });
  expect(await getCurrentTemperature(ottawa, "celsius")).toBe(24.3);
});

test("getCurrentTemperature envía coordenadas y unidad a la API", async () => {
  let requested = "";
  stubFetch((url) => {
    requested = url;
    return new Response(JSON.stringify({ current: { temperature_2m: 75.2 } }), { status: 200 });
  });

  expect(await getCurrentTemperature(ottawa, "fahrenheit")).toBe(75.2);

  const parsed = new URL(requested);
  expect(`${parsed.origin}${parsed.pathname}`).toBe("https://api.open-meteo.com/v1/forecast");
  expect(parsed.searchParams.get("latitude")).toBe(String(ottawa.latitude));
  expect(parsed.searchParams.get("longitude")).toBe(String(ottawa.longitude));
  expect(parsed.searchParams.get("current")).toBe("temperature_2m");
  expect(parsed.searchParams.get("temperature_unit")).toBe("fahrenheit");
});

test("getCurrentTemperature usa celsius por defecto en la petición", async () => {
  let requested = "";
  stubFetch((url) => {
    requested = url;
    return new Response(JSON.stringify({ current: { temperature_2m: 20 } }), { status: 200 });
  });

  await getCurrentTemperature(ottawa, "celsius");
  expect(new URL(requested).searchParams.get("temperature_unit")).toBe("celsius");
});

test("getCurrentTemperature lanza un error si la API falla", async () => {
  stubFetch(() => new Response("error", { status: 500 }));
  await expect(getCurrentTemperature(ottawa, "celsius")).rejects.toThrow("HTTP 500");
});

test("getCurrentTemperature rechaza respuestas sin el formato esperado", async () => {
  withJson({});
  await expect(getCurrentTemperature(ottawa, "celsius")).rejects.toThrow(
    "no tiene el formato esperado",
  );
});

test("getCurrentTemperature rechaza respuestas sin temperatura numérica", async () => {
  withJson({ current: { temperature_2m: "24" } });
  await expect(getCurrentTemperature(ottawa, "celsius")).rejects.toThrow(
    "no incluye la temperatura",
  );
});
