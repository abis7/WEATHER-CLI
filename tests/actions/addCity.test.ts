import { beforeEach, describe, expect, spyOn, test } from "bun:test";
import { addCity } from "../../src/actions/addCity.ts";
import { resetDataFile } from "../helpers/dataFile.ts";
import { jsonResponse, mockFetch } from "../helpers/fetchMock.ts";
import { makeAppData } from "../helpers/fixtures.ts";

const MADRID_RESULT = {
  id: 1,
  name: "Madrid",
  latitude: 40.4168,
  longitude: -3.7038,
  country: "España",
};

describe("addCity", () => {
  beforeEach(() => {
    resetDataFile();
    globalThis.prompt = () => null;
  });

  test("agrega la ciudad encontrada y guarda", async () => {
    globalThis.prompt = () => "Madrid";
    mockFetch(() => jsonResponse({ results: [MADRID_RESULT] }));
    const log = spyOn(console, "log");
    const data = makeAppData();

    await addCity(data);

    expect(data.cities).toHaveLength(1);
    expect(data.cities[0]?.name).toBe("Madrid");
    expect(log.mock.calls.join(" ")).toContain(
      "Ciudad agregada correctamente."
    );
  });

  test("no agrega duplicados", async () => {
    globalThis.prompt = () => "Madrid";
    mockFetch(() => jsonResponse({ results: [MADRID_RESULT] }));
    const log = spyOn(console, "log");
    const data = makeAppData({
      cities: [{ name: "Madrid", latitude: 40.4168, longitude: -3.7038 }],
    });

    await addCity(data);

    expect(data.cities).toHaveLength(1);
    expect(log.mock.calls.join(" ")).toContain(
      "Esa ciudad ya está registrada."
    );
  });

  test("cancela si la entrada es nula", async () => {
    const data = makeAppData();
    await addCity(data);
    expect(data.cities).toHaveLength(0);
  });
});