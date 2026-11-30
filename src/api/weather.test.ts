import { expect, mock, test } from "bun:test";
import { getCurrentTemperature } from "./weather.ts";
import type { City } from "../types/City.ts";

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
