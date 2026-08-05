import type { AppData, City } from "./types.ts";
import { geocode, formatCity } from "./geocoding.ts";
import { getWeather, getDailyForecast } from "./forecast.ts";
import { saveData } from "./storage.ts";
import { print, printError, readLine, pause } from "./io.ts";
import { cyan, yellow, green, bold } from "./colors.ts";
import { describeWeatherCode } from "./weathercodes.ts";

const BORDER = "════════════════════════════════════════";

const DATE_FMT = new Intl.DateTimeFormat("es", {
  weekday: "short",
  day: "2-digit",
  month: "short",
});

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
  option: string,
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
      await show7DayForecast(data);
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

async function fetchAndShow(city: City, data: AppData): Promise<void> {
  print(`\nConsultando ${formatCity(city)}...`);
  const reading = await getWeather(city, data.settings.unit);
  print(`${formatCity(city)}: ${yellow(`${reading.temp} ${reading.symbol}`)}`);
}

async function promptCity(label: string): Promise<City | null> {
  const name = readLine(label);
  if (name === null) {
    printError("Operación cancelada.");
    return null;
  }
  try {
    const city = await geocode(name);
    if (!city) {
      print(`No se encontró la ciudad '${name.trim()}'.`);
      return null;
    }
    return city;
  } catch (err) {
    printError(`Error de red: ${err instanceof Error ? err.message : String(err)}`);
    return null;
  }
}

async function showDefaultWeather(data: AppData): Promise<void> {
  if (!data.defaultCity) {
    print("No hay ciudad default configurada. Usa la opción 5 para establecerla.");
    return;
  }
  try {
    await fetchAndShow(data.defaultCity, data);
  } catch (err) {
    printError(`Error de red: ${err instanceof Error ? err.message : String(err)}`);
  }
  await pause();
}

async function showAllWeather(data: AppData): Promise<void> {
  if (data.cities.length === 0) {
    print("No hay ciudades registradas. Usa la opción 3 para agregar alguna.");
    await pause();
    return;
  }
  print("\nClima de todas las ciudades:");
  for (const city of data.cities) {
    try {
      await fetchAndShow(city, data);
    } catch (err) {
      printError(`${formatCity(city)}: error (${err instanceof Error ? err.message : String(err)})`);
    }
  }
  if (data.defaultCity && !data.cities.includes(data.defaultCity)) {
    print("\nCiudad default:");
    try {
      await fetchAndShow(data.defaultCity, data);
    } catch (err) {
      printError(`Error de red: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  await pause();
}

async function addCity(data: AppData): Promise<void> {
  const city = await promptCity("\nNombre de la ciudad a agregar: ");
  if (!city) {
    await pause();
    return;
  }
  print(`\nEncontrada: ${formatCity(city)} (${city.latitude}, ${city.longitude})`);
  const exists = data.cities.some(
    (c) => c.latitude === city.latitude && c.longitude === city.longitude
  );
  if (exists) {
    print("Esa ciudad ya está registrada.");
  } else {
    data.cities.push(city);
    await saveData(data);
    print(green("Ciudad agregada correctamente."));
  }
  await pause();
}

async function removeCity(data: AppData): Promise<void> {
  if (data.cities.length === 0) {
    print("No hay ciudades registradas para eliminar.");
    await pause();
    return;
  }
  print("\nCiudades registradas:");
  data.cities.forEach((c, i) => {
    print(`  ${i + 1}. ${formatCity(c)}`);
  });
  const idxStr = readLine("\nNúmero de la ciudad a eliminar: ");
  const idx = idxStr === null ? NaN : Number.parseInt(idxStr, 10);
  if (Number.isNaN(idx) || idx < 1 || idx > data.cities.length) {
    print("Número no válido.");
    await pause();
    return;
  }
  const removed = data.cities.splice(idx - 1, 1)[0];
  await saveData(data);
  if (removed) {
    print(`Eliminada: ${formatCity(removed)}`);
  } else {
    print("No se pudo eliminar la ciudad.");
  }
  await pause();
}

async function setDefaultCity(data: AppData): Promise<void> {
  const city = await promptCity("\nNombre de la ciudad default: ");
  if (!city) {
    await pause();
    return;
  }
  print(`\nEncontrada: ${formatCity(city)} (${city.latitude}, ${city.longitude})`);
  data.defaultCity = city;
  await saveData(data);
  print(green("Ciudad default guardada correctamente."));
  await pause();
}

async function show7DayForecast(data: AppData): Promise<void> {
  if (!data.defaultCity) {
    print("No hay ciudad default configurada. Usa la opción 5 para establecerla.");
    await pause();
    return;
  }
  const city = data.defaultCity;
  print(`\nConsultando pronóstico de 7 días para ${formatCity(city)}...`);
  try {
    const forecast = await getDailyForecast(city, data.settings.unit);
    const unitSymbol = data.settings.unit === "celsius" ? "C" : "F";
    print(`\n${cyan(`Pronóstico para ${formatCity(city)} (7 días):`)}`);
    for (const day of forecast) {
      const date = DATE_FMT.format(new Date(day.date + "T00:00:00"));
      const description = describeWeatherCode(day.weatherCode);
      const temps = yellow(`${day.tempMax}° / ${day.tempMin}° ${unitSymbol}`);
      print(`  ${bold(date)}  ${description}  ${temps}  ${day.precipitation} mm`);
    }
  } catch (err) {
    printError(`Error de red: ${err instanceof Error ? err.message : String(err)}`);
  }
  await pause();
}

async function settings(data: AppData): Promise<void> {
  print(`\nUnidad actual: ${data.settings.unit === "celsius" ? "°C Celsius" : "°F Fahrenheit"}`);
  const next = data.settings.unit === "celsius" ? "fahrenheit" : "celsius";
  const answer = readLine(`¿Cambiar a ${next === "celsius" ? "°C Celsius" : "°F Fahrenheit"}? (s/n): `);
  if (answer !== null && answer.trim().toLowerCase() === "s") {
    data.settings.unit = next;
    await saveData(data);
    print(green(`Unidad cambiada a ${next === "celsius" ? "°C Celsius" : "°F Fahrenheit"}.`));
  } else {
    print("Sin cambios.");
  }
  await pause();
}