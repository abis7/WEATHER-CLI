import { rmSync } from "node:fs";
import { join } from "node:path";

const TEST_ROOT = process.env.XDG_CONFIG_HOME ?? "";
export const TEST_DATA_FILE = join(TEST_ROOT, "weather-cli", "data.json");

export function resetDataFile(): void {
  rmSync(TEST_DATA_FILE, { force: true });
}