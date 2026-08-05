import type { AppData } from "../types/AppData.ts";
import type { MenuOption } from "../types/MenuOption.ts";
import { cyan } from "../utils/colors.ts";
import { BORDER } from "../utils/constants.ts";
import { print, printError } from "./output.ts";
import { showDefaultWeather } from "../actions/showDefaultWeather.ts";
import { showAllWeather } from "../actions/showAllWeather.ts";
import { addCity } from "../actions/addCity.ts";
import { removeCity } from "../actions/removeCity.ts";
import { setDefaultCity } from "../actions/setDefaultCity.ts";
import { showForecast } from "../actions/showForecast.ts";
import { settings } from "../actions/settings.ts";

export function renderMenu(data: AppData): void {
  print(`\n${cyan(BORDER)}`);
  print(cyan("         WEATHER CLI"));
  print(cyan(BORDER));
  print(`  ${cyan("1.")} Clima de ciudad default`);
  print(`  ${cyan("2.")} Clima de todas las ciudades (${data.cities.length})`);
  print(`  ${cyan("3.")} Buscar y agregar ciudad`);
  print(`  ${cyan("4.")} Eliminar ciudad`);
  print(`  ${cyan("5.")} Establecer ciudad default`);
  print(`  ${cyan("6.")} Pronóstico de 7 días`);
  print(`  ${cyan("8.")} Ajustes (°C)`);
  print(`  ${cyan("9.")} Salir`);
  print(cyan(BORDER));
}

export async function handleOption(
  option: MenuOption,
  data: AppData
): Promise<boolean> {
  switch (option) {
    case "1":
      await showDefaultWeather(data);
      return true;
    case "2":
      await showAllWeather(data);
      return true;
    case "3":
      await addCity(data);
      return true;
    case "4":
      await removeCity(data);
      return true;
    case "5":
      await setDefaultCity(data);
      return true;
    case "6":
      await showForecast(data);
      return true;
    case "8":
      await settings(data);
      return true;
    case "9":
      print(cyan("¡Hasta pronto!"));
      return false;
    default:
      printError("Opción no válida.");
      return true;
  }
}