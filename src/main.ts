import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demo, DATASET } from "./core.ts";
import { chartSVG } from "./grafico.ts";
import { serve } from "./servidor.ts";
const args: string[] = [];
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === "--lang") { i++; continue; }
  args.push(process.argv[i]);
}
const cmd = args[0] ?? "demo";
if (cmd === "--version" || cmd === "version") console.log("ara1865 1.0.0");
else if (cmd === "demo") console.log(JSON.stringify(demo(), null, 2));
else if (cmd === "rank" || cmd === "explore") {
  if (!args[1]) { console.error("usage: ara1865 rank exemplo/dados.json"); process.exit(2); }
  const d = JSON.parse(readFileSync(args[1], "utf8"));
  console.log(JSON.stringify(analyze(d.items?.length ? d.items : DATASET, d.threshold ?? 0, d.kind ?? "all"), null, 2));
} else if (cmd === "grafico") {
  if (args[1]) writeFileSync(args[1], chartSVG()); else process.stdout.write(chartSVG());
} else if (cmd === "serve") serve();
else { console.error("commands: demo | rank <file> | grafico [path] | serve | --version"); process.exit(2); }
