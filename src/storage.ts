import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { mkdirSync } from "node:fs";
import type { AppData } from "./types.ts";

const CONFIG_DIR = process.env.XDG_CONFIG_HOME || join(homedir(), ".config");
const APP_DIR = join(CONFIG_DIR, "weather-cli");
const DATA_FILE = join(APP_DIR, "data.json");

export function defaultData(): AppData {
  return {
    defaultCity: null,
    cities: [],
    settings: { unit: "celsius" },
  };
}

export async function loadData(): Promise<AppData> {
  const file = Bun.file(DATA_FILE);
  if (!(await file.exists())) {
    return defaultData();
  }
  try {
    const text = await file.text();
    const parsed = JSON.parse(text) as Partial<AppData>;
    return {
      defaultCity: parsed.defaultCity ?? null,
      cities: Array.isArray(parsed.cities) ? parsed.cities : [],
      settings: {
        unit: parsed.settings?.unit === "fahrenheit" ? "fahrenheit" : "celsius",
      },
    };
  } catch {
    return defaultData();
  }
}

export async function saveData(data: AppData): Promise<void> {
  mkdirSync(APP_DIR, { recursive: true });
  const file = Bun.file(DATA_FILE);
  await file.write(JSON.stringify(data, null, 2));
}