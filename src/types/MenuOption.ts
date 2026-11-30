import type { TemperatureUnit } from "./AppData.ts";

export type MenuOptionId = "1" | "2" | "3" | "4" | "5" | "8" | "9";

export interface MenuContext {
  cityCount: number;
  unit: TemperatureUnit;
}

export interface MenuOption {
  id: MenuOptionId;
  label: (context: MenuContext) => string;
}
