import { productsDb, type Product } from "../data/productsDb";
import type { Unit } from "../data/unitEquivalents";

export interface SharedIngredient {
  name: string;
  amount: number;
  unit: Unit;
}

const SEP = "|";
const ITEM_SEP = ";";
const VALID_UNITS: Unit[] = ["g", "ml", "tbsp", "tsp", "pcs"];

export function encodeShareUrl(ingredients: SharedIngredient[], servings: number): string {
  const parts = ingredients.map((i) => [i.name, i.amount, i.unit].join(SEP));
  const payload = [...parts, String(servings)].join(ITEM_SEP);
  const encoded = btoa(unescape(encodeURIComponent(payload)));
  const base = typeof window !== "undefined" ? window.location.origin + window.location.pathname : "";
  return `${base}?r=${encodeURIComponent(encoded)}`;
}

export function decodeShareUrl(): {
  ingredients: { product: Product; amount: number; unit: Unit }[];
  servings: number;
} | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const r = params.get("r");
  if (!r) return null;
  try {
    const decoded = decodeURIComponent(escape(atob(decodeURIComponent(r))));
    const parts = decoded.split(ITEM_SEP).filter(Boolean);
    if (parts.length === 0) return null;
    const servingsStr = parts.pop();
    const servings = Math.max(1, parseInt(servingsStr ?? "1", 10) || 1);
    const productByName = new Map(productsDb.map((p) => [p.name.toLowerCase(), p]));
    const ingredients = parts
      .map((item) => {
        const [name, amountStr, unit] = item.split(SEP);
        const amount = Math.max(0.1, parseFloat(amountStr ?? "100") || 100);
        const u: Unit = VALID_UNITS.includes((unit ?? "g") as Unit) ? (unit as Unit) : "g";
        const product = productByName.get((name ?? "").toLowerCase());
        if (!product) return null;
        return { product, amount, unit: u };
      })
      .filter((x): x is { product: Product; amount: number; unit: Unit } => x !== null);
    return { ingredients, servings };
  } catch {
    return null;
  }
}
