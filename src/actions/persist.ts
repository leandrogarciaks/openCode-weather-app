import { printError } from "../presentation/output.ts";
import { saveData } from "../storage/data.ts";
import type { AppData } from "../types/AppData.ts";

export async function persist(
  data: AppData,
  save: (data: AppData) => Promise<void> = saveData,
): Promise<void> {
  try {
    await save(data);
  } catch {
    printError("No se pudo guardar la configuración.");
  }
}
