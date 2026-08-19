import { describe, expect, test } from "bun:test";
import { formatCity, formatDate } from "../../src/utils/format.ts";
import { madrid } from "../helpers/fixtures.ts";

describe("formatCity", () => {
  test("solo el nombre cuando no hay admin1 ni país", () => {
    expect(formatCity({ name: "Roma", latitude: 41.9, longitude: 12.5 })).toBe(
      "Roma"
    );
  });

  test("agrega admin1 y país cuando existen", () => {
    expect(formatCity(madrid)).toBe("Madrid, Comunidad de Madrid, España");
  });

  test("omite admin1 si es igual al nombre", () => {
    expect(
      formatCity({
        name: "Barcelona",
        latitude: 41.38,
        longitude: 2.17,
        admin1: "Barcelona",
      })
    ).toBe("Barcelona");
  });

  test("agrega solo el país cuando no hay admin1", () => {
    expect(
      formatCity({ name: "Roma", latitude: 41.9, longitude: 12.5, country: "Italia" })
    ).toBe("Roma, Italia");
  });
});

describe("formatDate", () => {
  test("formatea la fecha en español", () => {
    expect(formatDate("2026-08-18")).toBe("mar, 18 ago");
  });

  test("no lanza para una fecha válida", () => {
    expect(() => formatDate("2026-01-01")).not.toThrow();
  });
});