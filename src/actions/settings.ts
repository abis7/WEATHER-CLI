import type { AppData } from "../types/AppData.ts";
import type { TemperatureUnit } from "../types/Weather.ts";
import { green } from "../utils/colors.ts";
import { print, pause } from "../presentation/output.ts";
import { readLine } from "../presentation/input.ts";
import { getUnit, toggleUnit } from "../storage/settingsStorage.ts";
import { saveData } from "../storage/fileStore.ts";

function unitLabel(unit: TemperatureUnit): string {
  return unit === "celsius" ? "°C Celsius" : "°F Fahrenheit";
}

export async function settings(data: AppData): Promise<void> {
  const current = getUnit(data);
  print(`\nUnidad actual: ${unitLabel(current)}`);
  const next: TemperatureUnit = current === "celsius" ? "fahrenheit" : "celsius";
  const answer = readLine(`¿Cambiar a ${unitLabel(next)}? (s/n): `);
  if (answer !== null && answer.trim().toLowerCase() === "s") {
    toggleUnit(data);
    await saveData(data);
    print(green(`Unidad cambiada a ${unitLabel(next)}.`));
  } else {
    print("Sin cambios.");
  }
  await pause();
}