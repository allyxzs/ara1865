import { createServer } from "node:http";
import { analyze, demo, DATASET } from "./core.ts";
import { PAGE } from "./pagina.ts";
export function makeServer() {
  return createServer((req, res) => {
    const url = req.url ?? "/";
    const json = (v: unknown) => { res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify(v)); };
    if (url === "/") { res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); res.end(PAGE); }
    else if (url === "/api/health") json({ ok: true, agente: "ara1865", porta: 18650 });
    else if (url === "/api/demo") json(demo());
    else if ((url === "/api/rank" || url === "/api/explore") && req.method === "POST") {
      let body = ""; req.on("data", c => body += c);
      req.on("end", () => { try { const d = JSON.parse(body || "{}");
        json(analyze(DATASET, Number(d.threshold ?? 0), String(d.kind ?? "all")));
      } catch { res.writeHead(400); res.end("bad json"); } });
    } else { res.writeHead(404); res.end("not found"); }
  });
}
export function serve(): void {
  makeServer().listen(18650, "127.0.0.1", () =>
    console.log("ARA 1865 Ports and Harbors Atlas at http://127.0.0.1:18650"));
}
