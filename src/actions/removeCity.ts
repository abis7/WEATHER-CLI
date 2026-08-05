import type { AppData } from "../types/AppData.ts";
import { formatCity } from "../utils/format.ts";
import { print, pause } from "../presentation/output.ts";
import { readLine } from "../presentation/input.ts";
import { getCities, removeCityAt } from "../storage/citiesStorage.ts";
import { saveData } from "../storage/fileStore.ts";
import { listCities } from "./listCities.ts";

export async function removeCity(data: AppData): Promise<void> {
  const cities = getCities(data);
  if (cities.length === 0) {
    print("No hay ciudades registradas para eliminar.");
    await pause();
    return;
  }
  listCities(data);
  const idxStr = readLine("\nNúmero de la ciudad a eliminar: ");
  const idx = idxStr === null ? NaN : Number.parseInt(idxStr, 10);
  if (Number.isNaN(idx) || idx < 1 || idx > cities.length) {
    print("Número no válido.");
    await pause();
    return;
  }
  const removed = removeCityAt(data, idx - 1);
  await saveData(data);
  if (removed) {
    print(`Eliminada: ${formatCity(removed)}`);
  } else {
    print("No se pudo eliminar la ciudad.");
  }
  await pause();
}