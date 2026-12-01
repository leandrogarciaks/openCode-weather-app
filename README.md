## Weather CLI APP

El objetivo de esta aplicación es que creemos una aplicación de consola que pida que ingresemos la ciudad, Al final, generaremos un binario ejecutable.

### Opciones:

- Ingresar el nombre de una ciudad.
- Guardar la ciudad por defecto.
- Registrar varias otras ciudades para buscar el clima en esas otras ciudades.

## Stack

- Bun.js
- OpenMeteo

## Ejemplo de petición http:

1. Paso 1: Geocoding API.
2. Paso 2: OpenMeteo API.

```
https://geocoding-api.open-meteo.com/v1/search?name=Ottawa&count=1&language=es&format=json
https://api.open-meteo.com/v1/forecast?latitude=45.41117&longitude=-75.69812&current=temperature_2m
```

## Inicializar proyecto

```bash
bun init
```

### Ejemplo del menú
Esta es la apariencia que deseamos crear

```bash
════════════════════════════════════════
         WEATHER CLI
════════════════════════════════════════
  1. Clima de ciudad default
  2. Clima de todas las ciudades (1)
  3. Buscar y agregar ciudad
  4. Eliminar ciudad
  5. Establecer ciudad default
  8. Ajustes (°C)
  9. Salir
════════════════════════════════════════
  Selecciona una opción: 5
```

## Uso

```bash
bun install
bun start
```

También se puede ejecutar directamente con `bun src/index.ts`. El estado (ciudades,
ciudad default y unidad de temperatura) se guarda en `~/.weather-cli/data.json`.

## Compilación

```bash
bun run build
```

Ejecuta primero los tests; si fallan, **no se compila**. Genera el binario `./weather`, ejecutable directamente:

```bash
./weather
```

## Comandos de verificación

```bash
bun check
bun test
```

Todos los tests están en `tests/`. Se ejecutan directamente con `bun test` (sin flags ni mocks globales).

## Releases

El workflow [`.github/workflows/release.yml`](.github/workflows/release.yml) crea el tag `v<version>` y un GitHub Release cuando se hace push a `main` con cambios en `package.json` (o manualmente desde Actions). La versión se lee del campo `version` de `package.json` (actualmente `1.0.0`).

El release incluye binarios para Linux x64, macOS x64, macOS arm64 y Windows x64. Se compilan en un runner Ubuntu: `bun run build` genera el binario Linux y los demás usan `bun build --compile --target=...`. Si el tag ya existe, el workflow se omite sin fallar.
