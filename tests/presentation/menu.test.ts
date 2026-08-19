import type { Mock } from "bun:test";
import { beforeEach, describe, expect, spyOn, test } from "bun:test";
import { handleOption, renderMenu } from "../../src/presentation/menu.ts";
import type { MenuOption } from "../../src/types/MenuOption.ts";
import { makeAppData } from "../helpers/fixtures.ts";

function output(spy: Mock<(...args: any[]) => any>): string {
  return spy.mock.calls.map((call) => call.join(" ")).join("\n");
}

describe("menu", () => {
  beforeEach(() => {
    globalThis.prompt = () => null;
  });

  test("renderMenu muestra el título y las opciones", () => {
    const log = spyOn(console, "log");
    renderMenu(makeAppData({ cities: [{ name: "A", latitude: 1, longitude: 1 }] }));
    const text = output(log);
    expect(text).toContain("WEATHER CLI");
    expect(text).toContain("1. Clima de ciudad default");
    expect(text).toContain("Clima de todas las ciudades (1)");
    expect(text).toContain("9. Salir");
  });

  test("opción 1: avisa sin ciudad default", async () => {
    const log = spyOn(console, "log");
    const running = await handleOption("1", makeAppData());
    expect(running).toBe(true);
    expect(output(log)).toContain("No hay ciudad default");
  });

  test("opción 2: avisa sin ciudades registradas", async () => {
    const log = spyOn(console, "log");
    const running = await handleOption("2", makeAppData());
    expect(running).toBe(true);
    expect(output(log)).toContain("No hay ciudades registradas");
  });

  test("opción 3: cancela al no ingresar nada", async () => {
    const err = spyOn(console, "error");
    const running = await handleOption("3", makeAppData());
    expect(running).toBe(true);
    expect(output(err)).toContain("Operación cancelada.");
  });

  test("opción 4: avisa sin ciudades para eliminar", async () => {
    const log = spyOn(console, "log");
    const running = await handleOption("4", makeAppData());
    expect(running).toBe(true);
    expect(output(log)).toContain("No hay ciudades registradas para eliminar.");
  });

  test("opción 5: cancela al no ingresar nada", async () => {
    const err = spyOn(console, "error");
    const running = await handleOption("5", makeAppData());
    expect(running).toBe(true);
    expect(output(err)).toContain("Operación cancelada.");
  });

  test("opción 6: avisa sin ciudad default", async () => {
    const log = spyOn(console, "log");
    const running = await handleOption("6", makeAppData());
    expect(running).toBe(true);
    expect(output(log)).toContain("No hay ciudad default");
  });

  test("opción 8: no cambia la unidad sin confirmación", async () => {
    const log = spyOn(console, "log");
    const data = makeAppData();
    const running = await handleOption("8", data);
    expect(running).toBe(true);
    expect(data.settings.unit).toBe("celsius");
    expect(output(log)).toContain("Sin cambios.");
  });

  test("opción 9: termina la aplicación", async () => {
    const log = spyOn(console, "log");
    const running = await handleOption("9", makeAppData());
    expect(running).toBe(false);
    expect(output(log)).toContain("¡Hasta pronto!");
  });

  test("opción inválida: muestra error y continúa", async () => {
    const err = spyOn(console, "error");
    const running = await handleOption("7" as MenuOption, makeAppData());
    expect(running).toBe(true);
    expect(output(err)).toContain("Opción no válida.");
  });
});