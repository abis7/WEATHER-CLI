import type { City, GeocodingResponse } from "./types.ts";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

export async function geocode(name: string): Promise<City | null> {
  const trimmed = name.trim();
  if (!trimmed) return null;

  const url = `${GEOCODING_URL}?name=${encodeURIComponent(trimmed)}&count=1&language=es&format=json`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Geocoding API respondió ${res.status}`);
  }

  const data = (await res.json()) as GeocodingResponse;
  const result = data.results?.[0];
  if (!result) return null;

  return {
    name: result.name,
    latitude: result.latitude,
    longitude: result.longitude,
    country: result.country,
    admin1: result.admin1,
    country_code: result.country_code,
  };
}

export function formatCity(city: City): string {
  const parts = [city.name];
  if (city.admin1 && city.admin1 !== city.name) parts.push(city.admin1);
  if (city.country) parts.push(city.country);
  return parts.join(", ");
}