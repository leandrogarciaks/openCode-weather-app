const CODES = {
  cyan: 36,
  yellow: 33,
  green: 32,
  red: 31,
} as const;

export type Color = keyof typeof CODES;

const RESET = "\x1b[0m";

function colorsEnabled(): boolean {
  const force = process.env.FORCE_COLOR;
  if (force) return force !== "0";
  if (process.env.NO_COLOR) return false;
  return process.stdout.isTTY === true;
}

export function paint(text: string, color: Color): string {
  if (!colorsEnabled()) return text;
  return `\x1b[${CODES[color]}m${text}${RESET}`;
}
