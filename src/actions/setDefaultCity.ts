import type { AppData } from "../types/AppData.ts";
import { formatCity } from "../utils/format.ts";
import { green } from "../utils/colors.ts";
import { print, pause } from "../presentation/output.ts";
import { setDefaultCity as applyDefaultCity } from "../storage/citiesStorage.ts";
import { saveData } from "../storage/fileStore.ts";
import { promptCity } from "./promptCity.ts";

export async function setDefaultCity(data: AppData): Promise<void> {
  const city = await promptCity("\nNombre de la ciudad default: ");
  if (!city) {
    await pause();
    return;
  }
  print(`\nEncontrada: ${formatCity(city)} (${city.latitude}, ${city.longitude})`);
  applyDefaultCity(data, city);
  await saveData(data);
  print(green("Ciudad default guardada correctamente."));
  await pause();
}