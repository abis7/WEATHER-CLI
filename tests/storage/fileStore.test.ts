import { beforeEach, describe, expect, test } from "bun:test";
import {
  defaultData,
  loadData,
  saveData,
} from "../../src/storage/fileStore.ts";
import { TEST_DATA_FILE, resetDataFile } from "../helpers/dataFile.ts";
import { madrid, makeAppData } from "../helpers/fixtures.ts";

describe("fileStore", () => {
  beforeEach(() => {
    resetDataFile();
  });

  test("defaultData devuelve estado vacío", () => {
    expect(defaultData()).toEqual(makeAppData());
  });

  test("loadData devuelve defaults sin archivo", async () => {
    expect(await loadData()).toEqual(makeAppData());
  });

  test("saveData + loadData hacen roundtrip", async () => {
    const data = makeAppData({ defaultCity: madrid, cities: [madrid] });
    await saveData(data);
    expect(await loadData()).toEqual(data);
  });

  test("loadData con JSON corrupto devuelve defaults", async () => {
    await Bun.file(TEST_DATA_FILE).write("{no es json");
    expect(await loadData()).toEqual(makeAppData());
  });

  test("loadData normaliza unidad inválida a celsius", async () => {
    await Bun.file(TEST_DATA_FILE).write(
      JSON.stringify({ settings: { unit: "kelvin" }, cities: "x" })
    );
    expect(await loadData()).toEqual(makeAppData());
  });

  test("loadData conserva fahrenheit", async () => {
    await Bun.file(TEST_DATA_FILE).write(
      JSON.stringify({ settings: { unit: "fahrenheit" }, cities: [madrid] })
    );
    expect(await loadData()).toEqual(
      makeAppData({ cities: [madrid], settings: { unit: "fahrenheit" } })
    );
  });
});