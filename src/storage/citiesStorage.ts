import type { AppData } from "../types/AppData.ts";
import type { City } from "../types/City.ts";

export function getCities(data: AppData): City[] {
  return data.cities;
}

export function getDefaultCity(data: AppData): City | null {
  return data.defaultCity;
}

export function setDefaultCity(data: AppData, city: City): void {
  data.defaultCity = city;
}

export function findCity(data: AppData, city: City): boolean {
  return data.cities.some(
    (c) => c.latitude === city.latitude && c.longitude === city.longitude
  );
}

export function addCity(data: AppData, city: City): boolean {
  if (findCity(data, city)) return false;
  data.cities.push(city);
  return true;
}

export function removeCityAt(data: AppData, index: number): City | null {
  if (index < 0 || index >= data.cities.length) return null;
  return data.cities.splice(index, 1)[0] ?? null;
}