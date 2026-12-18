# ARA 1865 — Ports and Harbors Atlas

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1865 logo" width="420">

> The great harbors of the world, ranked by the boxes they move.

## What it does

A local atlas of great ports and harbors: container throughput in million TEU, berths, region mix, top-three concentration and a ranking filter by minimum throughput.

**Throughput (million TEU)** · **Berths (approx.)** · Top 3 share of throughput (%): **43.98**

## Demo data (deterministic, offline)

| Ports and Harbors Atlas | Country | Throughput (million TEU) | Berths (approx.) | Year |
|---|---|---:|---:|---:|
| Shanghai | China | 49.2 | 125 | 1843 |
| Singapore | Singapore | 39 | 67 | 1819 |
| Ningbo–Zhoushan | China | 35.3 | 191 | 738 |
| Qingdao | China | 30 | 120 | 1892 |
| Shenzhen | China | 29.9 | 140 | 1979 |

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Run it

```sh
make serve        # or: ./bin/ara1865 serve
./bin/ara1865 demo
./bin/ara1865 rank exemplo/dados.json
```

Then open http://127.0.0.1:18650 — English by default, with PT/ES selector saved in your browser.

## API

`GET /api/health`, `GET /api/demo`, `POST /api/rank` with `{"threshold": number, "kind": "all"}`. CLI: `demo`, `rank exemplo/dados.json`, `grafico`, `serve`, `--version`.

## Tests

```sh
make check
```

`make check` runs the test suite (including EN/PT/ES i18n key parity and README links), regenerates the chart and diffs it byte-for-byte, and runs the demo and the example file.

## Privacy

Local-first: the server binds only to `127.0.0.1:18650`, uses only the standard library, has zero dependencies, no CDN and no telemetry. Nothing leaves your machine.

## Honest limits

Throughput figures are rounded recent-year public values for exploration; rankings shift every year. Check port authorities for operational or commercial decisions.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
