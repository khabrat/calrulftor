import { useState } from "react";
import type { Ingredient } from "../hooks/useCalorieCalculator";
import { exportToJson, exportToText, downloadFile } from "../utils/exportRecipe";
import { encodeShareUrl } from "../utils/shareUrl";
import type { Unit } from "../data/unitEquivalents";

interface ActionButtonsProps {
  ingredients: Ingredient[];
  summary: { totalWeight: number; totalCalories: number; caloriesPer100g: number };
  servings: number;
  onClear: () => void;
  compact?: boolean;
}

export function ActionButtons({
  ingredients,
  summary,
  servings,
  onClear,
  compact,
}: ActionButtonsProps) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "ok" | "err">("idle");

  const handleExportJson = () => {
    const json = exportToJson(
      ingredients,
      summary.totalWeight,
      summary.totalCalories,
      summary.caloriesPer100g,
      servings
    );
    downloadFile(json, "recipe-calories.json", "application/json");
  };

  const handleExportText = () => {
    const text = exportToText(
      ingredients,
      summary.totalWeight,
      summary.totalCalories,
      summary.caloriesPer100g,
      servings
    );
    downloadFile(text, "recipe-calories.txt", "text/plain;charset=utf-8");
  };

  const handleShare = async () => {
    const url = encodeShareUrl(
      ingredients.map((i) => ({ name: i.name, amount: i.amount, unit: i.unit as Unit })),
      servings
    );
    try {
      await navigator.clipboard.writeText(url);
      setCopyStatus("ok");
      setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      setCopyStatus("err");
      setTimeout(() => setCopyStatus("idle"), 2000);
    }
  };

  return (
    <div className={`calc-actions ${compact ? "calc--compact" : ""}`}>
      <button type="button" className="calc-btn calc-btn--secondary" onClick={onClear}>
        Очистить всё
      </button>
      <div className="calc-actions-group">
        <button type="button" className="calc-btn calc-btn--secondary" onClick={handleExportJson}>
          Экспорт JSON
        </button>
        <button type="button" className="calc-btn calc-btn--secondary" onClick={handleExportText}>
          Экспорт TXT
        </button>
        <button
          type="button"
          className="calc-btn calc-btn--secondary"
          onClick={handleShare}
          title="Скопировать ссылку"
        >
          {copyStatus === "ok" ? "Скопировано!" : copyStatus === "err" ? "Ошибка" : "Поделиться"}
        </button>
      </div>
    </div>
  );
}
