import { beforeEach, describe, expect, spyOn, test } from "bun:test";
import { showForecast } from "../../src/actions/showForecast.ts";
import { resetDataFile } from "../helpers/dataFile.ts";
import { jsonResponse, mockFetch } from "../helpers/fetchMock.ts";
import { madrid, makeAppData } from "../helpers/fixtures.ts";

const DAILY = {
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

describe("showForecast", () => {
  beforeEach(() => {
    resetDataFile();
    globalThis.prompt = () => null;
  });

  test("avisa si no hay ciudad default", async () => {
    const log = spyOn(console, "log");
    await showForecast(makeAppData());
    expect(log.mock.calls.join(" ")).toContain("No hay ciudad default");
  });

  test("muestra el pronóstico de 7 días", async () => {
    mockFetch(() => jsonResponse({ daily: DAILY }));
    const log = spyOn(console, "log");
    const data = makeAppData({ defaultCity: madrid });

    await showForecast(data);

    const text = log.mock.calls.join(" ");
    expect(text).toContain("Pronóstico para Madrid");
    expect(text).toContain("mm");
  });

  test("muestra error de red", async () => {
    mockFetch(() => jsonResponse({}, 500));
    const err = spyOn(console, "error");
    const data = makeAppData({ defaultCity: madrid });

    await showForecast(data);

    expect(err.mock.calls.join(" ")).toContain("Error de red");
  });
});