import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, demo, DATASET } from "../src/core.ts";
import { chartSVG } from "../src/grafico.ts";
import { PAGE } from "../src/pagina.ts";
import { makeServer } from "../src/servidor.ts";

test("demo sorted and complete", () => {
  const d = demo(); assert.equal(d.summary.count, 11);
  for (let i = 1; i < d.items.length; i++) assert.ok(d.items[i].value <= d.items[i - 1].value);
  assert.equal(d.summary.top_name, d.items[0].name);
});
test("filter threshold and kind", () => {
  assert.ok(analyze(DATASET, 20, "all").items.every(i => i.value >= 20));
  const k = analyze(DATASET, 0, "asia");
  assert.ok(k.summary.count > 0 && k.items.every(i => i.kind === "asia"));
});
test("insight and shares", () => {
  const d = demo();
  assert.ok(Math.abs(d.summary.insight - 43.98) < 0.011);
  assert.ok(Math.abs(d.items.reduce((s, i) => s + (i.share_pct ?? 0), 0) - 100) < 0.2);
});
test("empty filter", () => assert.equal(analyze(DATASET, 1e9, "all").summary.count, 0));
test("chart deterministic and matches file", () => {
  assert.equal(chartSVG(), chartSVG());
  assert.equal(readFileSync(new URL("../assets/grafico.svg", import.meta.url), "utf8"), chartSVG());
});
test("i18n page: 3 dictionaries, selector, localStorage", () => {
  for (const s of ['"en":', '"pt":', '"es":', "localStorage", 'data-lang="en"', 'data-lang="pt"', 'data-lang="es"'])
    assert.ok(PAGE.includes(s), s);
  for (const key of ["title", "slogan", "explore", "results", "footer", "extrasTitle"])
    assert.ok(PAGE.split(`"${key}":`).length - 1 >= 3, key);
});
test("readmes exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const t = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"]) assert.ok(t.includes(link), f + " " + link);
  }
});
test("health, demo and POST api", async () => {
  const srv = makeServer(); await new Promise<void>(r => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as { port: number }).port;
  try {
    const h = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json() as any;
    assert.equal(h.ok, true); assert.equal(h.agente, "ara1865");
    const d = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json() as any;
    assert.ok(d.summary.count > 0);
    const p = await (await fetch(`http://127.0.0.1:${port}/api/rank`, { method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ threshold: 20, kind: "all" }) })).json() as any;
    assert.ok(p.items.every((i: any) => i.value >= 20));
  } finally { srv.close(); }
});
