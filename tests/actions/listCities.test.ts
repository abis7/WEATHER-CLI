import type { Mock } from "bun:test";
import { describe, expect, spyOn, test } from "bun:test";
import { listCities } from "../../src/actions/listCities.ts";
import { barcelona, madrid, makeAppData } from "../helpers/fixtures.ts";

function output(spy: Mock<(...args: any[]) => any>): string {
  return spy.mock.calls.map((call) => call.join(" ")).join("\n");
}

describe("listCities", () => {
  test("muestra las ciudades numeradas", () => {
    const log = spyOn(console, "log");
    listCities(makeAppData({ cities: [madrid, barcelona] }));
    const text = output(log);
    expect(text).toContain("Ciudades registradas:");
    expect(text).toContain("1. Madrid, Comunidad de Madrid, España");
    expect(text).toContain("2. Barcelona, Cataluña, España");
  });

  test("usa un encabezado personalizado", () => {
    const log = spyOn(console, "log");
    listCities(makeAppData({ cities: [madrid] }), "Lista:");
    expect(log.mock.calls[0]?.[0]).toBe("Lista:");
  });
});