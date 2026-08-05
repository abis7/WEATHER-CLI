import type { AppData } from "../types/AppData.ts";
import type { City } from "../types/City.ts";
import { getWeather } from "../api/weather.ts";
import { formatCity } from "../utils/format.ts";
import { yellow } from "../utils/colors.ts";
import { print } from "../presentation/output.ts";
import { getUnit } from "../storage/settingsStorage.ts";

export async function fetchAndShow(city: City, data: AppData): Promise<void> {
  print(`\nConsultando ${formatCity(city)}...`);
  const reading = await getWeather(city, getUnit(data));
  print(`${formatCity(city)}: ${yellow(`${reading.temp} ${reading.symbol}`)}`);
}