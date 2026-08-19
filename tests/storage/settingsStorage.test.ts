import { describe, expect, test } from "bun:test";
import {
  getUnit,
  setUnit,
  toggleUnit,
} from "../../src/storage/settingsStorage.ts";
import { makeAppData } from "../helpers/fixtures.ts";

describe("settingsStorage", () => {
  test("getUnit devuelve celsius por defecto", () => {
    expect(getUnit(makeAppData())).toBe("celsius");
  });

  test("setUnit cambia la unidad", () => {
    const data = makeAppData();
    setUnit(data, "fahrenheit");
    expect(getUnit(data)).toBe("fahrenheit");
  });

  test("toggleUnit alterna celsius -> fahrenheit -> celsius", () => {
    const data = makeAppData();
    expect(toggleUnit(data)).toBe("fahrenheit");
    expect(toggleUnit(data)).toBe("celsius");
    expect(getUnit(data)).toBe("celsius");
  });
});