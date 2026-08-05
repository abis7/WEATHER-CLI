import type { AppData } from "../types/AppData.ts";
import { formatCity } from "../utils/format.ts";
import { green } from "../utils/colors.ts";
import { print, pause } from "../presentation/output.ts";
import { addCity as addToStore } from "../storage/citiesStorage.ts";
import { saveData } from "../storage/fileStore.ts";
import { promptCity } from "./promptCity.ts";

export async function addCity(data: AppData): Promise<void> {
  const city = await promptCity("\nNombre de la ciudad a agregar: ");
  if (!city) {
    await pause();
    return;
  }
  print(`\nEncontrada: ${formatCity(city)} (${city.latitude}, ${city.longitude})`);
  if (addToStore(data, city)) {
    await saveData(data);
    print(green("Ciudad agregada correctamente."));
  } else {
    print("Esa ciudad ya está registrada.");
  }
  await pause();
}