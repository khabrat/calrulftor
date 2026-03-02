/**
 * Unit to grams conversion (approximate, for common cooking)
 * Used when user selects tbsp, tsp, or pcs instead of grams
 */

export type Unit = "g" | "ml" | "tbsp" | "tsp" | "pcs";

export const UNIT_LABELS: Record<Unit, string> = {
  g: "г",
  ml: "мл",
  tbsp: "ст. л.",
  tsp: "ч. л.",
  pcs: "шт.",
};

// Default grams per unit for dense/solid foods (flour, sugar, etc.)
const DEFAULT_TBSP_G = 15;
const DEFAULT_TSP_G = 5;

// Product categories for better conversion (denser = more grams per tbsp)
const DENSE_PRODUCTS = ["мука", "сахар", "соль", "какао", "крахмал", "пудра"];
const LIQUID_PRODUCTS = ["молоко", "масло", "сливки", "вода", "сок", "бульон"];
const PIECE_PRODUCTS: Record<string, number> = {
  яйцо: 50,
  яйца: 50,
  картофель: 100,
  помидор: 120,
  огурец: 100,
  яблоко: 150,
  лук: 100,
  банан: 120,
  лимон: 60,
  апельсин: 150,
  груша: 150,
};

/**
 * Convert amount in given unit to grams
 */
export function convertToGrams(
  amount: number,
  unit: Unit,
  productName: string
): number {
  if (unit === "g") return amount;
  if (unit === "ml") return amount; // assume 1:1 for liquids/dense foods

  const lower = productName.toLowerCase();

  if (unit === "pcs") {
    for (const [key, grams] of Object.entries(PIECE_PRODUCTS)) {
      if (lower.includes(key)) return amount * grams;
    }
    return amount * 50; // default ~50g per piece
  }

  if (unit === "tbsp") {
    if (DENSE_PRODUCTS.some((p) => lower.includes(p))) return amount * 20;
    if (LIQUID_PRODUCTS.some((p) => lower.includes(p))) return amount * 15;
    return amount * DEFAULT_TBSP_G;
  }

  if (unit === "tsp") {
    if (DENSE_PRODUCTS.some((p) => lower.includes(p))) return amount * 7;
    if (LIQUID_PRODUCTS.some((p) => lower.includes(p))) return amount * 5;
    return amount * DEFAULT_TSP_G;
  }

  return amount;
}
