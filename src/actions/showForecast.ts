import type { AppData } from "../types/AppData.ts";
import { getDailyForecast } from "../api/weather.ts";
import { formatCity, formatDate } from "../utils/format.ts";
import { describeWeatherCode } from "../utils/weathercodes.ts";
import { cyan, yellow, bold } from "../utils/colors.ts";
import { print, printError, pause } from "../presentation/output.ts";
import { getDefaultCity } from "../storage/citiesStorage.ts";
import { getUnit } from "../storage/settingsStorage.ts";

export async function showForecast(data: AppData): Promise<void> {
  const city = getDefaultCity(data);
  if (!city) {
    print("No hay ciudad default configurada. Usa la opción 5 para establecerla.");
    await pause();
    return;
  }
  const unit = getUnit(data);
  print(`\nConsultando pronóstico de 7 días para ${formatCity(city)}...`);
  try {
    const forecast = await getDailyForecast(city, unit);
    const unitSymbol = unit === "celsius" ? "C" : "F";
    print(`\n${cyan(`Pronóstico para ${formatCity(city)} (7 días):`)}`);
    for (const day of forecast) {
      const date = formatDate(day.date);
      const description = describeWeatherCode(day.weatherCode);
      const temps = yellow(`${day.tempMax}° / ${day.tempMin}° ${unitSymbol}`);
      print(`  ${bold(date)}  ${description}  ${temps}  ${day.precipitation} mm`);
    }
  } catch (err) {
    printError(`Error de red: ${err instanceof Error ? err.message : String(err)}`);
  }
  await pause();
}