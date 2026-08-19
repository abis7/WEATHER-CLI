import { beforeEach, describe, expect, spyOn, test } from "bun:test";
import { showAllWeather } from "../../src/actions/showAllWeather.ts";
import { resetDataFile } from "../helpers/dataFile.ts";
import { jsonResponse, mockFetch } from "../helpers/fetchMock.ts";
import { barcelona, madrid, makeAppData } from "../helpers/fixtures.ts";

describe("showAllWeather", () => {
  beforeEach(() => {
    resetDataFile();
    globalThis.prompt = () => null;
  });

  test("avisa si no hay ciudades", async () => {
    const log = spyOn(console, "log");
    await showAllWeather(makeAppData());
    expect(log.mock.calls.join(" ")).toContain(
      "No hay ciudades registradas"
    );
  });

  test("muestra el clima de todas las ciudades", async () => {
    mockFetch(() =>
      jsonResponse({
        current: { time: "2026-08-18T12:00", interval: 900, temperature_2m: 20 },
        current_units: { temperature_2m: "°C" },
      })
    );
    const log = spyOn(console, "log");
    const data = makeAppData({ cities: [madrid, barcelona] });

    await showAllWeather(data);

    const text = log.mock.calls.join(" ");
    expect(text).toContain("Clima de todas las ciudades:");
    expect(text).toContain("20 °C");
  });

  test("incluye la ciudad default si no está en la lista", async () => {
    mockFetch(() =>
      jsonResponse({
        current: { time: "2026-08-18T12:00", interval: 900, temperature_2m: 22 },
        current_units: { temperature_2m: "°C" },
      })
    );
    const log = spyOn(console, "log");
    const data = makeAppData({ cities: [barcelona], defaultCity: madrid });

    await showAllWeather(data);

    expect(log.mock.calls.join(" ")).toContain("Ciudad default:");
  });

  test("maneja errores por ciudad", async () => {
    mockFetch(() => jsonResponse({}, 500));
    const err = spyOn(console, "error");
    const data = makeAppData({ cities: [madrid] });

    await showAllWeather(data);

    expect(err.mock.calls.join(" ")).toContain("error (");
  });
});