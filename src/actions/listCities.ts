import type { AppData } from "../types/AppData.ts";
import { formatCity } from "../utils/format.ts";
import { print } from "../presentation/output.ts";
import { getCities } from "../storage/citiesStorage.ts";

export function listCities(data: AppData, header: string = "\nCiudades registradas:"): void {
  print(header);
  const cities = getCities(data);
  cities.forEach((c, i) => {
    print(`  ${i + 1}. ${formatCity(c)}`);
  });
}