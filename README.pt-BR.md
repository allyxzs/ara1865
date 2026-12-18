# ARA 1865 — Ports and Harbors Atlas

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1865 logo" width="420">

> Os grandes portos do mundo, ordenados pelas caixas que movimentam.

## O que faz

Um atlas local de grandes portos: movimentação de contêineres em milhões de TEU, berços, mistura de regiões, concentração dos três maiores e filtro de ranking por movimentação mínima.

**Movimentação (milhões de TEU)** · **Berços (aprox.)** · Participação dos 3 maiores (%): **43.98**

## Dados da demo (determinística, offline)

| Ports and Harbors Atlas | País | Movimentação (milhões de TEU) | Berços (aprox.) | Ano |
|---|---|---:|---:|---:|
| Shanghai | China | 49.2 | 125 | 1843 |
| Singapore | Singapore | 39 | 67 | 1819 |
| Ningbo–Zhoushan | China | 35.3 | 191 | 738 |
| Qingdao | China | 30 | 120 | 1892 |
| Shenzhen | China | 29.9 | 140 | 1979 |

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Como rodar

```sh
make serve        # or: ./bin/ara1865 serve
./bin/ara1865 demo
./bin/ara1865 rank exemplo/dados.json
```

Depois abra http://127.0.0.1:18650 — inglês por padrão, com seletor PT/ES salvo no navegador.

## API

`GET /api/health`, `GET /api/demo`, `POST /api/rank` com `{"threshold": número, "kind": "all"}`. CLI: `demo`, `rank exemplo/dados.json`, `grafico`, `serve`, `--version`.

## Testes

```sh
make check
```

`make check` roda os testes (incluindo paridade de chaves i18n EN/PT/ES e links dos READMEs), regenera o gráfico e compara byte a byte, e executa a demo e o exemplo.

## Privacidade

Local primeiro: o servidor escuta só em `127.0.0.1:18650`, usa só a biblioteca padrão, zero dependências, sem CDN e sem telemetria. Nada sai da sua máquina.

## Limites honestos

Os valores de movimentação são públicos recentes e arredondados, para exploração; rankings mudam todo ano. Consulte as autoridades portuárias para decisões operacionais ou comerciais.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
