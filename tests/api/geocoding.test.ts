import { describe, expect, test } from "bun:test";
import { geocode } from "../../src/api/geocoding.ts";
import { GEOCODING_URL } from "../../src/utils/constants.ts";
import { jsonResponse, mockFetch } from "../helpers/fetchMock.ts";

describe("geocode", () => {
  test("mapea los campos de la respuesta", async () => {
    const fetchMock = mockFetch(() =>
      jsonResponse({
        results: [
          {
            id: 1,
            name: "Madrid",
            latitude: 40.4168,
            longitude: -3.7038,
            country: "España",
            admin1: "Comunidad de Madrid",
            country_code: "ES",
          },
        ],
      })
    );

    const city = await geocode("Madrid");

    expect(city).toEqual({
      name: "Madrid",
      latitude: 40.4168,
      longitude: -3.7038,
      country: "España",
      admin1: "Comunidad de Madrid",
      country_code: "ES",
    });
    const url = fetchMock.mock.calls[0]?.[0] as string;
    expect(url.startsWith(GEOCODING_URL)).toBe(true);
  });

  test("codifica el nombre en la URL", async () => {
    const fetchMock = mockFetch(() => jsonResponse({}));
    await geocode("Ciudad de México");
    const url = fetchMock.mock.calls[0]?.[0] as string;
    expect(url).toContain(`name=${encodeURIComponent("Ciudad de México")}`);
  });

  test("devuelve null si no hay resultados", async () => {
    mockFetch(() => jsonResponse({ results: [] }));
    expect(await geocode("Ninguna")).toBeNull();
  });

  test("devuelve null si la respuesta no trae results", async () => {
    mockFetch(() => jsonResponse({}));
    expect(await geocode("Ninguna")).toBeNull();
  });

  test("lanza si la API responde con error", async () => {
    mockFetch(() => jsonResponse({ error: "boom" }, 500));
    expect(geocode("Madrid")).rejects.toThrow("500");
  });

  test("devuelve null con nombre vacío sin llamar a la API", async () => {
    const fetchMock = mockFetch(() => jsonResponse({}));
    expect(await geocode("   ")).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});