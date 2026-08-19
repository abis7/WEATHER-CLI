import { describe, expect, spyOn, test } from "bun:test";
import { fetchAndShow } from "../../src/actions/fetchAndShow.ts";
import { jsonResponse, mockFetch } from "../helpers/fetchMock.ts";
import { madrid, makeAppData } from "../helpers/fixtures.ts";

describe("fetchAndShow", () => {
  test("consulta y muestra la temperatura", async () => {
    mockFetch(() =>
      jsonResponse({
        current: { time: "2026-08-18T12:00", interval: 900, temperature_2m: 25 },
        current_units: { temperature_2m: "°C" },
      })
    );
    const log = spyOn(console, "log");
    const data = makeAppData();

    await fetchAndShow(madrid, data);

    const text = log.mock.calls.join(" ");
    expect(text).toContain("Consultando Madrid,");
    expect(text).toContain("25 °C");
  });

  test("usa la unidad configurada", async () => {
    mockFetch(() =>
      jsonResponse({
        current: { time: "2026-08-18T12:00", interval: 900, temperature_2m: 77 },
        current_units: { temperature_2m: "°F" },
      })
    );
    const log = spyOn(console, "log");
    const data = makeAppData({ settings: { unit: "fahrenheit" } });

    await fetchAndShow(madrid, data);

    expect(log.mock.calls.join(" ")).toContain("77 °F");
  });
});