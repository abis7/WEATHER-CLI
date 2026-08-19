import { beforeEach, describe, expect, spyOn, test } from "bun:test";
import { promptCity } from "../../src/actions/promptCity.ts";
import { jsonResponse, mockFetch } from "../helpers/fetchMock.ts";

describe("promptCity", () => {
  beforeEach(() => {
    globalThis.prompt = () => null;
  });

  test("devuelve la ciudad encontrada", async () => {
    globalThis.prompt = () => "Madrid";
    mockFetch(() =>
      jsonResponse({
        results: [
          { id: 1, name: "Madrid", latitude: 40.4168, longitude: -3.7038 },
        ],
      })
    );

    const city = await promptCity("Ciudad: ");

    expect(city).toMatchObject({ name: "Madrid", latitude: 40.4168 });
  });

  test("devuelve null al cancelar", async () => {
    const err = spyOn(console, "error");
    expect(await promptCity("Ciudad: ")).toBeNull();
    expect(err.mock.calls.join(" ")).toContain("Operación cancelada.");
  });

  test("devuelve null si no encuentra la ciudad", async () => {
    globalThis.prompt = () => "Ninguna";
    mockFetch(() => jsonResponse({ results: [] }));
    const log = spyOn(console, "log");

    expect(await promptCity("Ciudad: ")).toBeNull();
    expect(log.mock.calls.join(" ")).toContain(
      "No se encontró la ciudad 'Ninguna'."
    );
  });

  test("devuelve null ante error de red", async () => {
    globalThis.prompt = () => "Madrid";
    mockFetch(() => jsonResponse({}, 500));
    const err = spyOn(console, "error");

    expect(await promptCity("Ciudad: ")).toBeNull();
    expect(err.mock.calls.join(" ")).toContain("Error de red");
  });
});