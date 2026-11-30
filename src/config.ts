import { homedir } from "node:os";
import { join } from "node:path";

export const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
export const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
export const SEARCH_COUNT = 5;

export const DATA_DIR = join(homedir(), ".weather-cli");
export const DATA_FILE = join(DATA_DIR, "data.json");
