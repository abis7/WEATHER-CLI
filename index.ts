import type { AppData } from "./src/types.ts";
import { loadData } from "./src/storage.ts";
import { renderMenu, handleOption } from "./src/menu.ts";
import { readLine, clearScreen, print } from "./src/io.ts";

async function main(): Promise<void> {
  const data: AppData = await loadData();

  let running = true;
  while (running) {
    clearScreen();
    renderMenu(data);
    const option = readLine("  Selecciona una opción: ");
    if (option === null) {
      print("\nEntrada cancelada. Saliendo...");
      break;
    }
    running = await handleOption(option.trim(), data);
  }
}

void main();