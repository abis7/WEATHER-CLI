import type { City } from "../types/City.ts";
import { geocode } from "../api/geocoding.ts";
import { print, printError } from "../presentation/output.ts";
import { readLine } from "../presentation/input.ts";

export async function promptCity(label: string): Promise<City | null> {
  const name = readLine(label);
  if (name === null) {
    printError("Operación cancelada.");
    return null;
  }
  try {
    const city = await geocode(name);
    if (!city) {
      print(`No se encontró la ciudad '${name.trim()}'.`);
      return null;
    }
    return city;
  } catch (err) {
    printError(`Error de red: ${err instanceof Error ? err.message : String(err)}`);
    return null;
  }
}