// ARA 1865 Ports and Harbors Atlas — core (zero dependencies, Node 22+ type stripping).
export interface Item { name: string; place: string; kind: string; value: number; aux: number; year: number; share_pct?: number }
export const KIND_KEYS = ["asia", "europe", "americas"];
export const DATASET: Item[] = [
 {
  "name": "Shanghai",
  "place": "China",
  "kind": "asia",
  "value": 49.2,
  "aux": 125,
  "year": 1843
 },
 {
  "name": "Singapore",
  "place": "Singapore",
  "kind": "asia",
  "value": 39.0,
  "aux": 67,
  "year": 1819
 },
 {
  "name": "Ningbo–Zhoushan",
  "place": "China",
  "kind": "asia",
  "value": 35.3,
  "aux": 191,
  "year": 738
 },
 {
  "name": "Qingdao",
  "place": "China",
  "kind": "asia",
  "value": 30.0,
  "aux": 120,
  "year": 1892
 },
 {
  "name": "Shenzhen",
  "place": "China",
  "kind": "asia",
  "value": 29.9,
  "aux": 140,
  "year": 1979
 },
 {
  "name": "Guangzhou",
  "place": "China",
  "kind": "asia",
  "value": 25.4,
  "aux": 76,
  "year": 214
 },
 {
  "name": "Busan",
  "place": "South Korea",
  "kind": "asia",
  "value": 23.0,
  "aux": 169,
  "year": 1876
 },
 {
  "name": "Tianjin",
  "place": "China",
  "kind": "asia",
  "value": 22.2,
  "aux": 159,
  "year": 1860
 },
 {
  "name": "Rotterdam",
  "place": "Netherlands",
  "kind": "europe",
  "value": 13.4,
  "aux": 105,
  "year": 1328
 },
 {
  "name": "Los Angeles",
  "place": "United States",
  "kind": "americas",
  "value": 8.6,
  "aux": 25,
  "year": 1907
 },
 {
  "name": "Santos",
  "place": "Brazil",
  "kind": "americas",
  "value": 4.8,
  "aux": 55,
  "year": 1892
 }
];
export const round2 = (v: number): number => Math.round(v * 100) / 100;
export function insight(items: Item[]): number {
  if (!items.length) return 0;
  const sorted = [...items].sort((x, y) => y.value - x.value);
  const total = sorted.reduce((s, i) => s + i.value, 0);
  return total ? round2(100 * sorted.slice(0, 3).reduce((s, i) => s + i.value, 0) / total) : 0;
}
export function analyze(items: Item[], threshold = 0, kind = "all") {
  const out = items.filter(i => i.value >= threshold && (kind === "all" || i.kind === kind))
    .map(i => ({ ...i })).sort((x, y) => y.value - x.value);
  const total = out.reduce((s, i) => s + i.value, 0);
  for (const i of out) i.share_pct = total ? round2(100 * i.value / total) : 0;
  const kinds: Record<string, number> = {};
  for (const k of KIND_KEYS) kinds[k] = out.filter(i => i.kind === k).length;
  return { agent: "ara1865", name: "Ports and Harbors Atlas", port: 18650, items: out,
    summary: { count: out.length, total: round2(total),
      mean: out.length ? round2(total / out.length) : 0,
      top_name: out[0]?.name ?? "", top_value: out[0]?.value ?? 0,
      insight: insight(items), kinds } };
}
export const demo = () => analyze(DATASET, 0, "all");
