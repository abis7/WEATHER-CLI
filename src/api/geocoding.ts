import type { City, GeocodingResponse } from "../types/City.ts";
import { GEOCODING_URL } from "../utils/constants.ts";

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