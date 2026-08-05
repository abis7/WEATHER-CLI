import type { TemperatureUnit } from "./Weather.ts";
import type { City } from "./City.ts";

export interface Settings {
  unit: TemperatureUnit;
}

export interface AppData {
  defaultCity: City | null;
  cities: City[];
  settings: Settings;
}