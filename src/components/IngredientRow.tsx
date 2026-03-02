import type { Ingredient } from "../hooks/useCalorieCalculator";
import { UNIT_LABELS } from "../data/unitEquivalents";

interface IngredientRowProps {
  ingredient: Ingredient;
  onAmountChange: (id: string, amount: number) => void;
  onRemove: (id: string) => void;
  compact?: boolean;
}

export function IngredientRow({ ingredient, onAmountChange, onRemove, compact }: IngredientRowProps) {
  return (
    <div className={`calc-ingredient-row ${compact ? "calc--compact" : ""}`}>
      <div className="calc-ingredient-name">{ingredient.name}</div>
      <div className="calc-ingredient-fields">
        <input
          type="number"
          className="calc-input calc-input--small"
          min={0.1}
          step={0.1}
          value={ingredient.amount}
          onChange={(e) => onAmountChange(ingredient.id, parseFloat(e.target.value) || 0)}
        />
        <span className="calc-ingredient-unit">{UNIT_LABELS[ingredient.unit]}</span>
      </div>
      <div className="calc-ingredient-values">
        <span className="calc-ingredient-kcal">{ingredient.calories} ккал</span>
        <span className="calc-ingredient-bzhu">
          Б {ingredient.protein} · Ж {ingredient.fat} · У {ingredient.carbs}
        </span>
      </div>
      <button
        type="button"
        className="calc-btn calc-btn--icon"
        onClick={() => onRemove(ingredient.id)}
        title="Удалить"
        aria-label="Удалить"
      >
        ×
      </button>
    </div>
  );
}
