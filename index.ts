import type { AppData } from "./src/types/AppData.ts";
import type { MenuOption } from "./src/types/MenuOption.ts";
import { loadData } from "./src/storage/fileStore.ts";
import { renderMenu, handleOption } from "./src/presentation/menu.ts";
import { readLine } from "./src/presentation/input.ts";
import { clearScreen, print } from "./src/presentation/output.ts";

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
    running = await handleOption(option.trim() as MenuOption, data);
  }
}

void main();