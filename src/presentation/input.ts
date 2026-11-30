import type { City } from "../types/City.ts";

export function readInput(message: string): string | null {
  const answer = prompt(message);
  return answer === null ? null : answer.trim();
}

export function pickCity(cities: City[], answer: string): City | null {
  const index = Number(answer) - 1;
  if (!Number.isInteger(index) || index < 0 || index >= cities.length) return null;
  return cities[index] ?? null;
}
