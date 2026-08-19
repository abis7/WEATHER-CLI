import { describe, expect, test } from "bun:test";
import { bold, cyan, green, red, yellow } from "../../src/utils/colors.ts";

describe("colors", () => {
  test("devuelve texto plano cuando los colores están deshabilitados", () => {
    expect(cyan("hola")).toBe("hola");
    expect(yellow("hola")).toBe("hola");
    expect(green("hola")).toBe("hola");
    expect(red("hola")).toBe("hola");
    expect(bold("hola")).toBe("hola");
  });
});