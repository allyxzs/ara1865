import { demo } from "./core.ts";
const esc = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export function chartSVG(): string {
  const rep = demo(); const items = rep.items.slice(0, 8);
  const mx = Math.max(...items.map(i => i.value));
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 980 520"><rect width="980" height="520" rx="24" fill="#0b1220"/>`;
  s += `<text x="24" y="42" fill="#ffffff" font-size="24" font-weight="700">${esc(rep.name)} — ${esc("Throughput (million TEU)")}</text>`;
  items.forEach((i, idx) => {
    const y = 70 + idx * 52; const w = 520 * i.value / mx;
    s += `<text x="24" y="${y + 18}" fill="#dbe7f5" font-size="15">${esc(i.name.slice(0, 34))}</text><rect x="300" y="${y}" width="${w.toFixed(1)}" height="24" rx="8" fill="#38bdf8"/><text x="${(308 + w).toFixed(1)}" y="${y + 18}" fill="#22d3ee" font-size="15">${i.value}</text>`;
  });
  return s + "</svg>\n";
}
