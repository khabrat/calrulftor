import type { Summary } from "../hooks/useCalorieCalculator";

interface SummaryBlockProps {
  summary: Summary;
  servings: number;
  compact?: boolean;
}

export function SummaryBlock({ summary, servings, compact }: SummaryBlockProps) {
  return (
    <div className={`calc-summary ${compact ? "calc--compact" : ""}`}>
      <h3 className="calc-summary-title">Итоги</h3>
      <div className="calc-summary-grid">
        <div className="calc-summary-card">
          <span className="calc-summary-label">Итоговый вес блюда</span>
          <span className="calc-summary-value">{summary.totalWeight} г</span>
        </div>
        <div className="calc-summary-card">
          <span className="calc-summary-label">Калории в блюде</span>
          <span className="calc-summary-value">{summary.totalCalories} ккал</span>
        </div>
        <div className="calc-summary-card">
          <span className="calc-summary-label">Калории на 100 г</span>
          <span className="calc-summary-value">{summary.caloriesPer100g} ккал</span>
        </div>
        {servings > 1 && (
          <div className="calc-summary-card">
            <span className="calc-summary-label">На порцию ({servings})</span>
            <span className="calc-summary-value">{summary.perServing.calories} ккал</span>
          </div>
        )}
      </div>
      <div className="calc-summary-bzhu">
        <span>БЖУ на 100 г: Б {summary.proteinPer100g} · Ж {summary.fatPer100g} · У {summary.carbsPer100g}</span>
        {servings > 1 && (
          <span>БЖУ на порцию: Б {summary.perServing.protein} · Ж {summary.perServing.fat} · У {summary.perServing.carbs}</span>
        )}
      </div>
    </div>
  );
}
