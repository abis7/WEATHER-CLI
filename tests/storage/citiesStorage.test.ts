import { describe, expect, test } from "bun:test";
import {
  addCity,
  findCity,
  getCities,
  getDefaultCity,
  removeCityAt,
  setDefaultCity,
} from "../../src/storage/citiesStorage.ts";
import { barcelona, madrid, makeAppData } from "../helpers/fixtures.ts";

describe("citiesStorage", () => {
  test("getCities devuelve la lista de ciudades", () => {
    const data = makeAppData({ cities: [madrid, barcelona] });
    expect(getCities(data)).toEqual([madrid, barcelona]);
  });

  test("getDefaultCity devuelve null sin ciudad default", () => {
    expect(getDefaultCity(makeAppData())).toBeNull();
  });

  test("setDefaultCity guarda la ciudad", () => {
    const data = makeAppData();
    setDefaultCity(data, madrid);
    expect(getDefaultCity(data)).toBe(madrid);
  });

  test("findCity detecta por lat/lon", () => {
    const data = makeAppData({ cities: [madrid] });
    expect(findCity(data, madrid)).toBe(true);
    expect(findCity(data, barcelona)).toBe(false);
  });

  test("addCity agrega una ciudad nueva", () => {
    const data = makeAppData();
    expect(addCity(data, madrid)).toBe(true);
    expect(data.cities).toEqual([madrid]);
  });

  test("addCity rechaza duplicados", () => {
    const data = makeAppData({ cities: [madrid] });
    expect(addCity(data, madrid)).toBe(false);
    expect(data.cities).toHaveLength(1);
  });

  test("removeCityAt elimina y devuelve la ciudad", () => {
    const data = makeAppData({ cities: [madrid, barcelona] });
    expect(removeCityAt(data, 0)).toEqual(madrid);
    expect(data.cities).toEqual([barcelona]);
  });

  test("removeCityAt con índice inválido devuelve null y no muta", () => {
    const data = makeAppData({ cities: [madrid] });
    expect(removeCityAt(data, -1)).toBeNull();
    expect(removeCityAt(data, 5)).toBeNull();
    expect(data.cities).toEqual([madrid]);
  });
});