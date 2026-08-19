import { beforeEach, describe, expect, spyOn, test } from "bun:test";
import { settings } from "../../src/actions/settings.ts";
import { resetDataFile } from "../helpers/dataFile.ts";
import { makeAppData } from "../helpers/fixtures.ts";

describe("settings", () => {
  beforeEach(() => {
    resetDataFile();
    globalThis.prompt = () => null;
  });

  test("cambia a fahrenheit con 's'", async () => {
    globalThis.prompt = () => "s";
    const log = spyOn(console, "log");
    const data = makeAppData();

    await settings(data);

    expect(data.settings.unit).toBe("fahrenheit");
    expect(log.mock.calls.join(" ")).toContain("Unidad cambiada a °F Fahrenheit.");
  });

  test("no cambia con 'n'", async () => {
    globalThis.prompt = () => "n";
    const log = spyOn(console, "log");
    const data = makeAppData();

    await settings(data);

    expect(data.settings.unit).toBe("celsius");
    expect(log.mock.calls.join(" ")).toContain("Sin cambios.");
  });
});