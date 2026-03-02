import type { Ingredient } from "../hooks/useCalorieCalculator";
import { UNIT_LABELS, type Unit } from "../data/unitEquivalents";

export interface ExportData {
  ingredients: { name: string; amount: number; unit: Unit; grams: number; calories: number }[];
  totalWeight: number;
  totalCalories: number;
  caloriesPer100g: number;
  servings: number;
  perServingCalories: number;
  exportedAt: string;
}

export function exportToJson(
  ingredients: Ingredient[],
  totalWeight: number,
  totalCalories: number,
  caloriesPer100g: number,
  servings: number
): string {
  const data: ExportData = {
    ingredients: ingredients.map((i) => ({
      name: i.name,
      amount: i.amount,
      unit: i.unit,
      grams: i.grams,
      calories: i.calories,
    })),
    totalWeight,
    totalCalories,
    caloriesPer100g,
    servings,
    perServingCalories: servings > 0 ? Math.round(totalCalories / servings) : 0,
    exportedAt: new Date().toISOString(),
  };
  return JSON.stringify(data, null, 2);
}

export function exportToText(
  ingredients: Ingredient[],
  totalWeight: number,
  totalCalories: number,
  caloriesPer100g: number,
  servings: number
): string {
  const lines: string[] = [
    "Рецепт — расчёт калорийности",
    "==============================",
    "",
    "Ингредиенты:",
    ...ingredients.map((i) => `  - ${i.name}: ${i.amount} ${UNIT_LABELS[i.unit]} (${i.grams} г) — ${i.calories} ккал`),
    "",
    `Итого: ${totalWeight} г, ${totalCalories} ккал`,
    `На 100 г: ${caloriesPer100g} ккал`,
    servings > 0 ? `На порцию (${servings} порций): ${Math.round(totalCalories / servings)} ккал` : "",
    "",
    `Экспортировано: ${new Date().toLocaleString("ru-RU")}`,
  ].filter(Boolean);
  return lines.join("\n");
}

export function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
