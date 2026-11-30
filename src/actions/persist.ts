import { printError } from "../presentation/output.ts";
import { saveData } from "../storage/data.ts";
import type { AppData } from "../types/AppData.ts";

export async function persist(data: AppData): Promise<void> {
  try {
    await saveData(data);
  } catch {
    printError("No se pudo guardar la configuración.");
  }
}
