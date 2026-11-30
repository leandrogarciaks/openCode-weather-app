import { addCity } from "./actions/addCity.ts";
import { showAllWeather, showDefaultWeather } from "./actions/getWeather.ts";
import { removeCity } from "./actions/removeCity.ts";
import { setDefaultCity } from "./actions/setDefaultCity.ts";
import { toggleUnit } from "./actions/toggleUnit.ts";
import { printMenu, readMenuOption } from "./presentation/menu.ts";
import { printInfo } from "./presentation/output.ts";
import { loadData } from "./storage/data.ts";

async function main(): Promise<void> {
  const data = await loadData();
  printInfo("Bienvenido a Weather CLI.");

  for (;;) {
    printMenu(data.cities.length, data.settings.unit);
    const selection = readMenuOption();
    if (selection.kind === "eof") break;
    if (selection.kind === "quit") {
      printInfo("¡Hasta luego!");
      return;
    }
    if (selection.kind === "invalid") continue;

    switch (selection.id) {
      case "1":
        await showDefaultWeather(data);
        break;
      case "2":
        await showAllWeather(data);
        break;
      case "3":
        await addCity(data);
        break;
      case "4":
        await removeCity(data);
        break;
      case "5":
        await setDefaultCity(data);
        break;
      case "8":
        await toggleUnit(data);
        break;
    }
  }
}

await main();
