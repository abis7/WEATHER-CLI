import type { AppData } from "../types/AppData.ts";
import { print, printError, pause } from "../presentation/output.ts";
import { getDefaultCity } from "../storage/citiesStorage.ts";
import { fetchAndShow } from "./fetchAndShow.ts";

export async function showDefaultWeather(data: AppData): Promise<void> {
  const city = getDefaultCity(data);
  if (!city) {
    print("No hay ciudad default configurada. Usa la opción 5 para establecerla.");
    return;
  }
  try {
    await fetchAndShow(city, data);
  } catch (err) {
    printError(`Error de red: ${err instanceof Error ? err.message : String(err)}`);
  }
  await pause();
}