import type { City } from "../types/City.ts";
import type {
  DailyForecast,
  DailyForecastResponse,
  ForecastResponse,
  TemperatureUnit,
  WeatherReading,
} from "../types/Weather.ts";
import { FORECAST_URL } from "../utils/constants.ts";

export async function getWeather(
  city: City,
  unit: TemperatureUnit
): Promise<WeatherReading> {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: "temperature_2m",
  });
  if (unit === "fahrenheit") {
    params.set("temperature_unit", "fahrenheit");
  }

  const url = `${FORECAST_URL}?${params.toString()}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Forecast API respondió ${res.status}`);
  }

  const data = (await res.json()) as ForecastResponse;
  const temp = data.current?.temperature_2m;
  if (typeof temp !== "number") {
    throw new Error("La API no devolvió la temperatura actual");
  }

  const symbol = data.current_units?.temperature_2m ?? (unit === "celsius" ? "°C" : "°F");
  return { temp, symbol };
}

export async function getDailyForecast(
  city: City,
  unit: TemperatureUnit
): Promise<DailyForecast[]> {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    daily: "weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum",
    forecast_days: "7",
    timezone: "auto",
  });
  if (unit === "fahrenheit") {
    params.set("temperature_unit", "fahrenheit");
  }

  const url = `${FORECAST_URL}?${params.toString()}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Forecast API respondió ${res.status}`);
  }

  const data = (await res.json()) as DailyForecastResponse;
  const daily = data.daily;
  if (!daily) {
    throw new Error("La API no devolvió el pronóstico diario");
  }

  const { time, temperature_2m_max, temperature_2m_min, weathercode, precipitation_sum } = daily;
  const len = time?.length;
  if (
    typeof len !== "number" ||
    temperature_2m_max?.length !== len ||
    temperature_2m_min?.length !== len ||
    weathercode?.length !== len ||
    precipitation_sum?.length !== len
  ) {
    throw new Error("La API devolvió datos diarios incompletos");
  }

  const forecasts: DailyForecast[] = [];
  for (let i = 0; i < len; i++) {
    const date = time[i];
    const tempMax = temperature_2m_max[i];
    const tempMin = temperature_2m_min[i];
    const weatherCode = weathercode[i];
    const precipitation = precipitation_sum[i];
    if (
      date === undefined ||
      tempMax === undefined ||
      tempMin === undefined ||
      weatherCode === undefined ||
      precipitation === undefined
    ) {
      throw new Error("La API devolvió una entrada diaria incompleta");
    }
    forecasts.push({ date, tempMax, tempMin, weatherCode, precipitation });
  }
  return forecasts;
}