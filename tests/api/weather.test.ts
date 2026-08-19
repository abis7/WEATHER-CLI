import { describe, expect, test } from "bun:test";
import { getDailyForecast, getWeather } from "../../src/api/weather.ts";
import { FORECAST_URL } from "../../src/utils/constants.ts";
import { jsonResponse, mockFetch } from "../helpers/fetchMock.ts";
import { madrid } from "../helpers/fixtures.ts";

describe("getWeather", () => {
  test("devuelve temperatura y símbolo", async () => {
    const fetchMock = mockFetch(() =>
      jsonResponse({
        current: {
          time: "2026-08-18T12:00",
          interval: 900,
          temperature_2m: 31.2,
        },
        current_units: { temperature_2m: "°C" },
      })
    );

    const reading = await getWeather(madrid, "celsius");

    expect(reading).toEqual({ temp: 31.2, symbol: "°C" });
    const url = fetchMock.mock.calls[0]?.[0] as string;
    expect(url.startsWith(FORECAST_URL)).toBe(true);
    expect(url).toContain(`latitude=${madrid.latitude}`);
    expect(url).toContain(`longitude=${madrid.longitude}`);
  });

  test("solicita fahrenheit cuando la unidad lo pide", async () => {
    const fetchMock = mockFetch(() =>
      jsonResponse({
        current: { time: "2026-08-18T12:00", interval: 900, temperature_2m: 90 },
        current_units: { temperature_2m: "°F" },
      })
    );

    const reading = await getWeather(madrid, "fahrenheit");

    expect(reading.symbol).toBe("°F");
    const url = fetchMock.mock.calls[0]?.[0] as string;
    expect(url).toContain("temperature_unit=fahrenheit");
  });

  test("usa el símbolo por unidad si current_units falta", async () => {
    mockFetch(() =>
      jsonResponse({
        current: { time: "2026-08-18T12:00", interval: 900, temperature_2m: 10 },
      })
    );
    expect((await getWeather(madrid, "celsius")).symbol).toBe("°C");
    expect((await getWeather(madrid, "fahrenheit")).symbol).toBe("°F");
  });

  test("lanza ante error HTTP", async () => {
    mockFetch(() => jsonResponse({}, 503));
    expect(getWeather(madrid, "celsius")).rejects.toThrow("503");
  });

  test("lanza si no hay temperatura actual", async () => {
    mockFetch(() => jsonResponse({}));
    expect(getWeather(madrid, "celsius")).rejects.toThrow("temperatura");
  });
});

describe("getDailyForecast", () => {
  const daily = {
    time: [
      "2026-08-18",
      "2026-08-19",
      "2026-08-20",
      "2026-08-21",
      "2026-08-22",
      "2026-08-23",
      "2026-08-24",
    ],
    temperature_2m_max: [31, 30, 29, 28, 27, 26, 25],
    temperature_2m_min: [20, 19, 18, 17, 16, 15, 14],
    weathercode: [0, 1, 2, 3, 61, 80, 95],
    precipitation_sum: [0, 0, 0.2, 1, 2, 3, 0],
  };

  test("devuelve el pronóstico de 7 días", async () => {
    mockFetch(() => jsonResponse({ daily }));
    const forecast = await getDailyForecast(madrid, "celsius");

    expect(forecast).toHaveLength(7);
    expect(forecast[0]).toEqual({
      date: "2026-08-18",
      tempMax: 31,
      tempMin: 20,
      weatherCode: 0,
      precipitation: 0,
    });
  });

  test("lanza si la API no devuelve daily", async () => {
    mockFetch(() => jsonResponse({}));
    expect(getDailyForecast(madrid, "celsius")).rejects.toThrow("pronóstico");
  });

  test("lanza si los arrays diarios están incompletos", async () => {
    mockFetch(() =>
      jsonResponse({ daily: { ...daily, temperature_2m_max: [31, 30] } })
    );
    expect(getDailyForecast(madrid, "celsius")).rejects.toThrow("incompletos");
  });

  test("lanza ante error HTTP", async () => {
    mockFetch(() => jsonResponse({}, 502));
    expect(getDailyForecast(madrid, "celsius")).rejects.toThrow("502");
  });
});