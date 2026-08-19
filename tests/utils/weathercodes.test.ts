import { describe, expect, test } from "bun:test";
import { describeWeatherCode } from "../../src/utils/weathercodes.ts";

describe("describeWeatherCode", () => {
  test("código 0 es Despejado", () => {
    expect(describeWeatherCode(0)).toBe("Despejado");
  });

  test("código 61 es Lluvia ligera", () => {
    expect(describeWeatherCode(61)).toBe("Lluvia ligera");
  });

  test("código 95 es Tormenta", () => {
    expect(describeWeatherCode(95)).toBe("Tormenta");
  });

  test("código desconocido muestra Código X", () => {
    expect(describeWeatherCode(999)).toBe("Código 999");
  });
});