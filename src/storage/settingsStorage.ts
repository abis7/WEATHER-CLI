import type { AppData } from "../types/AppData.ts";
import type { TemperatureUnit } from "../types/Weather.ts";

export function getUnit(data: AppData): TemperatureUnit {
  return data.settings.unit;
}

export function setUnit(data: AppData, unit: TemperatureUnit): void {
  data.settings.unit = unit;
}

export function toggleUnit(data: AppData): TemperatureUnit {
  const next: TemperatureUnit = data.settings.unit === "celsius" ? "fahrenheit" : "celsius";
  data.settings.unit = next;
  return next;
}