import { readInput } from "./input.ts";
import { printError } from "./output.ts";
import { paint } from "../utils/colors.ts";
import { unitLabel } from "../utils/format.ts";
import type { TemperatureUnit } from "../types/AppData.ts";
import type { MenuOption, MenuOptionId } from "../types/MenuOption.ts";

const LINE = "═".repeat(42);

export const MENU_OPTIONS: MenuOption[] = [
  { id: "1", label: () => "  1. Clima de ciudad default" },
  {
    id: "2",
    label: ({ cityCount }) => `  2. Clima de todas las ciudades (${cityCount})`,
  },
  { id: "3", label: () => "  3. Buscar y agregar ciudad" },
  { id: "4", label: () => "  4. Eliminar ciudad" },
  { id: "5", label: () => "  5. Establecer ciudad default" },
  { id: "8", label: ({ unit }) => `  8. Ajustes (${unitLabel(unit)})` },
  { id: "9", label: () => "  9. Salir" },
];

export type MenuSelection =
  | { kind: "option"; id: MenuOptionId }
  | { kind: "invalid" }
  | { kind: "quit" }
  | { kind: "eof" };

function isMenuOptionId(value: string): value is MenuOptionId {
  return MENU_OPTIONS.some((option) => option.id === value);
}

export function printMenu(cityCount: number, unit: TemperatureUnit): void {
  const line = (text: string): void => console.log(paint(text, "cyan"));
  line(LINE);
  line("         WEATHER CLI");
  line(LINE);
  for (const option of MENU_OPTIONS) {
    line(option.label({ cityCount, unit }));
  }
  line(LINE);
}

export function readMenuOption(): MenuSelection {
  const answer = readInput("  Selecciona una opción: ");
  if (answer === null) return { kind: "eof" };
  if (answer === "9") return { kind: "quit" };
  if (isMenuOptionId(answer)) return { kind: "option", id: answer };

  printError("Opción inválida.");
  return { kind: "invalid" };
}
