import { beforeEach, describe, expect, spyOn, test } from "bun:test";
import { setDefaultCity } from "../../src/actions/setDefaultCity.ts";
import { resetDataFile } from "../helpers/dataFile.ts";
import { jsonResponse, mockFetch } from "../helpers/fetchMock.ts";
import { makeAppData } from "../helpers/fixtures.ts";

describe("setDefaultCity", () => {
  beforeEach(() => {
    resetDataFile();
    globalThis.prompt = () => null;
  });

  test("establece la ciudad default y guarda", async () => {
    globalThis.prompt = () => "Madrid";
    mockFetch(() =>
      jsonResponse({
        results: [{ id: 1, name: "Madrid", latitude: 40.4168, longitude: -3.7038 }],
      })
    );
    const log = spyOn(console, "log");
    const data = makeAppData();

    await setDefaultCity(data);

    expect(data.defaultCity?.name).toBe("Madrid");
    expect(log.mock.calls.join(" ")).toContain(
      "Ciudad default guardada correctamente."
    );
  });

  test("cancela si la entrada es nula", async () => {
    const data = makeAppData();
    await setDefaultCity(data);
    expect(data.defaultCity).toBeNull();
  });
});