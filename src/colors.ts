const RESET = "\x1b[0m";

const CODES = {
  cyan: "\x1b[36m",
  yellow: "\x1b[33m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  bold: "\x1b[1m",
} as const;

type ColorName = keyof typeof CODES;

function supportsColor(): boolean {
  if (process.env.FORCE_COLOR) return true;
  if (process.env.NO_COLOR !== undefined) return false;
  return Boolean(process.stdout.isTTY);
}

const enabled = supportsColor();

function wrap(color: ColorName, text: string): string {
  if (!enabled) return text;
  return `${CODES[color]}${text}${RESET}`;
}

export const cyan = (text: string): string => wrap("cyan", text);
export const yellow = (text: string): string => wrap("yellow", text);
export const green = (text: string): string => wrap("green", text);
export const red = (text: string): string => wrap("red", text);
export const bold = (text: string): string => wrap("bold", text);