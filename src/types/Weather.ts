export type TemperatureUnit = "celsius" | "fahrenheit";

export interface WeatherReading {
  temp: number;
  symbol: string;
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

export interface DailyForecast {
  date: string;
  tempMax: number;
  tempMin: number;
  weatherCode: number;
  precipitation: number;
}

export interface DailyForecastResponse {
  daily?: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weathercode: number[];
    precipitation_sum: number[];
  };
  daily_units?: {
    temperature_2m_max: string;
    temperature_2m_min: string;
    precipitation_sum: string;
  };
}