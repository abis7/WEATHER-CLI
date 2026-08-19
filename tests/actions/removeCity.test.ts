import { beforeEach, describe, expect, spyOn, test } from "bun:test";
import { removeCity } from "../../src/actions/removeCity.ts";
import { resetDataFile } from "../helpers/dataFile.ts";
import { barcelona, madrid, makeAppData } from "../helpers/fixtures.ts";

describe("removeCity", () => {
  beforeEach(() => {
    resetDataFile();
    globalThis.prompt = () => null;
  });

  test("elimina una ciudad válida", async () => {
    globalThis.prompt = () => "1";
    const log = spyOn(console, "log");
    const data = makeAppData({ cities: [madrid, barcelona] });

    await removeCity(data);

    expect(data.cities).toHaveLength(1);
    expect(data.cities[0]?.name).toBe("Barcelona");
    expect(log.mock.calls.join(" ")).toContain("Eliminada:");
  });

  test("avisa si no hay ciudades", async () => {
    const log = spyOn(console, "log");
    await removeCity(makeAppData());
    expect(log.mock.calls.join(" ")).toContain(
      "No hay ciudades registradas para eliminar."
    );
  });

  test("rechaza un número no válido", async () => {
    globalThis.prompt = () => "9";
    const log = spyOn(console, "log");
    const data = makeAppData({ cities: [madrid] });

    await removeCity(data);

    expect(data.cities).toHaveLength(1);
    expect(log.mock.calls.join(" ")).toContain("Número no válido.");
  });

  test("cancela si la entrada es nula", async () => {
    const data = makeAppData({ cities: [madrid] });
    await removeCity(data);
    expect(data.cities).toHaveLength(1);
  });
});