import { describe, expect, spyOn, test } from "bun:test";
import { readLine } from "../../src/presentation/input.ts";

describe("readLine", () => {
  test("delega en prompt con el mensaje", () => {
    const spy = spyOn(globalThis, "prompt").mockReturnValue("Madrid");
    expect(readLine("Ciudad: ")).toBe("Madrid");
    expect(spy).toHaveBeenCalledWith("Ciudad: ");
  });

  test("devuelve null cuando se cancela", () => {
    spyOn(globalThis, "prompt").mockReturnValue(null);
    expect(readLine()).toBeNull();
  });
});