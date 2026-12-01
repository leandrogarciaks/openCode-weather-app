import { mock } from "bun:test";

const originalLog = console.log;
const originalForce = process.env.FORCE_COLOR;
const originalNoColor = process.env.NO_COLOR;

/** Captura console.log y desactiva los colores para hacer asserts deterministas. */
export function captureLog(): string[] {
  delete process.env.FORCE_COLOR;
  process.env.NO_COLOR = "1";
  const lines: string[] = [];
  console.log = mock((line: string) => {
    lines.push(line);
  });
  return lines;
}

/** Restaura console.log y las variables de entorno de color. */
export function restoreConsole(): void {
  console.log = originalLog;
  if (originalForce !== undefined) process.env.FORCE_COLOR = originalForce;
  else delete process.env.FORCE_COLOR;
  if (originalNoColor !== undefined) process.env.NO_COLOR = originalNoColor;
  else delete process.env.NO_COLOR;
}
