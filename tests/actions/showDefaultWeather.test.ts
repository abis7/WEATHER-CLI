import { beforeEach, describe, expect, spyOn, test } from "bun:test";
import { showDefaultWeather } from "../../src/actions/showDefaultWeather.ts";
import { resetDataFile } from "../helpers/dataFile.ts";
import { jsonResponse, mockFetch } from "../helpers/fetchMock.ts";
import { madrid, makeAppData } from "../helpers/fixtures.ts";

describe("showDefaultWeather", () => {
  beforeEach(() => {
    resetDataFile();
    globalThis.prompt = () => null;
  });

  test("avisa si no hay ciudad default", async () => {
    const log = spyOn(console, "log");
    await showDefaultWeather(makeAppData());
    expect(log.mock.calls.join(" ")).toContain("No hay ciudad default");
  });

  test("muestra el clima de la ciudad default", async () => {
    mockFetch(() =>
      jsonResponse({
        current: { time: "2026-08-18T12:00", interval: 900, temperature_2m: 15 },
        current_units: { temperature_2m: "°C" },
      })
    );
    const log = spyOn(console, "log");
    const data = makeAppData({ defaultCity: madrid });

    await showDefaultWeather(data);

    expect(log.mock.calls.join(" ")).toContain("15 °C");
  });

  test("muestra error de red", async () => {
    mockFetch(() => jsonResponse({}, 500));
    const err = spyOn(console, "error");
    const data = makeAppData({ defaultCity: madrid });

    await showDefaultWeather(data);

    expect(err.mock.calls.join(" ")).toContain("Error de red");
  });
});