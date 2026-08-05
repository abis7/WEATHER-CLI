import { red } from "./colors.ts";

export function print(message: string = ""): void {
  console.log(message);
}

export function printError(message: string): void {
  console.error(red(message));
}

export function readLine(message: string = ""): string | null {
  return prompt(message);
}

export function clearScreen(): void {
  console.clear();
}

export function pause(message: string = "\nPresiona Enter para continuar..."): void {
  prompt(message);
}