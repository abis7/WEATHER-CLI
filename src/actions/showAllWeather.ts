import type { AppData } from "../types/AppData.ts";
import { formatCity } from "../utils/format.ts";
import { print, printError, pause } from "../presentation/output.ts";
import { getCities, getDefaultCity } from "../storage/citiesStorage.ts";
import { fetchAndShow } from "./fetchAndShow.ts";

export async function showAllWeather(data: AppData): Promise<void> {
  const cities = getCities(data);
  if (cities.length === 0) {
    print("No hay ciudades registradas. Usa la opción 3 para agregar alguna.");
    await pause();
    return;
  }
  print("\nClima de todas las ciudades:");
  for (const city of cities) {
    try {
      await fetchAndShow(city, data);
    } catch (err) {
      printError(`${formatCity(city)}: error (${err instanceof Error ? err.message : String(err)})`);
    }
  }
  const defaultCity = getDefaultCity(data);
  if (defaultCity && !cities.includes(defaultCity)) {
    print("\nCiudad default:");
    try {
      await fetchAndShow(defaultCity, data);
    } catch (err) {
      printError(`Error de red: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  await pause();
}