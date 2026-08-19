import type { AppData } from "../../src/types/AppData.ts";
import type { City } from "../../src/types/City.ts";

export const madrid: City = {
  name: "Madrid",
  latitude: 40.4168,
  longitude: -3.7038,
  country: "España",
  admin1: "Comunidad de Madrid",
  country_code: "ES",
};

export const barcelona: City = {
  name: "Barcelona",
  latitude: 41.3829,
  longitude: 2.1774,
  country: "España",
  admin1: "Cataluña",
  country_code: "ES",
};

export const london: City = {
  name: "Londres",
  latitude: 51.5074,
  longitude: -0.1278,
  country: "Reino Unido",
  admin1: "Inglaterra",
  country_code: "GB",
};

export function makeAppData(overrides: Partial<AppData> = {}): AppData {
  return {
    defaultCity: null,
    cities: [],
    settings: { unit: "celsius" },
    ...overrides,
  };
}