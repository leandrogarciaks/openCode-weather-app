import { printInfo } from "../presentation/output.ts";
import { toggleUnitSetting } from "../storage/settingsStorage.ts";
import { unitLabel } from "../utils/format.ts";
import { persist } from "./persist.ts";
import type { AppData } from "../types/AppData.ts";

export async function toggleUnit(
  data: AppData,
  save: (data: AppData) => Promise<void> = persist,
): Promise<void> {
  const unit = toggleUnitSetting(data);
  await save(data);
  printInfo(`Unidad de temperatura: ${unitLabel(unit)}.`);
}
