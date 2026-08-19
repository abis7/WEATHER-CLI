import { describe, expect, spyOn, test } from "bun:test";
import { clearScreen, pause, print, printError } from "../../src/presentation/output.ts";

describe("output", () => {
  test("print escribe por consola", () => {
    const log = spyOn(console, "log");
    print("hola");
    expect(log).toHaveBeenCalledWith("hola");
  });

  test("printError escribe en error", () => {
    const err = spyOn(console, "error");
    printError("boom");
    expect(err).toHaveBeenCalledWith("boom");
  });

  test("clearScreen limpia la consola", () => {
    const clear = spyOn(console, "clear");
    clearScreen();
    expect(clear).toHaveBeenCalled();
  });

  test("pause solicita entrada", () => {
    const spy = spyOn(globalThis, "prompt");
    pause();
    expect(spy).toHaveBeenCalled();
  });
});