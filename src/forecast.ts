import type { City, ForecastResponse, TemperatureUnit, WeatherReading } from "./types.ts";

const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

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