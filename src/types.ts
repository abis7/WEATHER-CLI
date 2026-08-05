export type TemperatureUnit = "celsius" | "fahrenheit";

export interface City {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
  country_code?: string;
}

export interface Settings {
  unit: TemperatureUnit;
}

export interface AppData {
  defaultCity: City | null;
  cities: City[];
  settings: Settings;
}

export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
  country_code?: string;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface ForecastResponse {
  current?: {
    time: string;
    interval: number;
    temperature_2m: number;
  };
  current_units?: {
    temperature_2m: string;
  };
}

export interface WeatherReading {
  temp: number;
  symbol: string;
}