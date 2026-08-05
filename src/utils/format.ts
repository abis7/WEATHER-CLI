import type { City } from "../types/City.ts";

const DATE_FMT = new Intl.DateTimeFormat("es", {
  weekday: "short",
  day: "2-digit",
  month: "short",
});

export function formatCity(city: City): string {
  const parts = [city.name];
  if (city.admin1 && city.admin1 !== city.name) parts.push(city.admin1);
  if (city.country) parts.push(city.country);
  return parts.join(", ");
}

export function formatDate(date: string): string {
  return DATE_FMT.format(new Date(date + "T00:00:00"));
}