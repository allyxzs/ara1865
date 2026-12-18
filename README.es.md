# ARA 1865 — Ports and Harbors Atlas

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1865 logo" width="420">

> Los grandes puertos del mundo, ordenados por las cajas que mueven.

## Qué hace

Un atlas local de grandes puertos: movimiento de contenedores en millones de TEU, muelles, mezcla de regiones, concentración de los tres mayores y filtro de ranking por movimiento mínimo.

**Movimiento (millones de TEU)** · **Muelles (aprox.)** · Participación de los 3 mayores (%): **43.98**

## Datos de la demo (determinista, sin conexión)

| Ports and Harbors Atlas | País | Movimiento (millones de TEU) | Muelles (aprox.) | Año |
|---|---|---:|---:|---:|
| Shanghai | China | 49.2 | 125 | 1843 |
| Singapore | Singapore | 39 | 67 | 1819 |
| Ningbo–Zhoushan | China | 35.3 | 191 | 738 |
| Qingdao | China | 30 | 120 | 1892 |
| Shenzhen | China | 29.9 | 140 | 1979 |

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```sh
make serve        # or: ./bin/ara1865 serve
./bin/ara1865 demo
./bin/ara1865 rank exemplo/dados.json
```

Luego abre http://127.0.0.1:18650 — inglés por defecto, con selector PT/ES guardado en el navegador.

## API

`GET /api/health`, `GET /api/demo`, `POST /api/rank` con `{"threshold": número, "kind": "all"}`. CLI: `demo`, `rank exemplo/dados.json`, `grafico`, `serve`, `--version`.

## Pruebas

```sh
make check
```

`make check` ejecuta las pruebas (incluida la paridad de claves i18n EN/PT/ES y enlaces de los README), regenera el gráfico y lo compara byte a byte, y ejecuta la demo y el ejemplo.

## Privacidad

Local primero: el servidor escucha solo en `127.0.0.1:18650`, usa solo la biblioteca estándar, cero dependencias, sin CDN y sin telemetría. Nada sale de tu máquina.

## Límites honestos

Las cifras de movimiento son públicas recientes y redondeadas, para explorar; los rankings cambian cada año. Consulta a las autoridades portuarias para decisiones operativas o comerciales.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
