import { useEffect, useState } from "react";
import { useCalorieCalculator } from "../hooks/useCalorieCalculator";
import { decodeShareUrl } from "../utils/shareUrl";
import { IngredientAdder } from "../components/IngredientAdder";
import { IngredientRow } from "../components/IngredientRow";
import { SummaryBlock } from "../components/SummaryBlock";
import { ActionButtons } from "../components/ActionButtons";
import { SettingsPanel } from "../components/SettingsPanel";
import { useTheme } from "../context/ThemeContext";

export function CalculatorPage() {
  const { compact } = useTheme();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const calc = useCalorieCalculator(1);

  // Parse share URL on mount (run once)
  useEffect(() => {
    const decoded = decodeShareUrl();
    if (decoded && decoded.ingredients.length > 0) {
      calc.setIngredientsFromList(decoded.ingredients);
      calc.setServings(decoded.servings);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="calc-page">
      <header className="calc-header">
        <p className="calc-brand">Готовим Вкусно</p>
        <h1 className="calc-title">Рассчитайте калорийность блюда</h1>
        <p className="calc-subtitle">Узнайте сколько калорий содержит ваш любимый рецепт!</p>
        <button
          type="button"
          className="calc-btn calc-btn--icon calc-settings-trigger"
          onClick={() => setSettingsOpen(true)}
          title="Настройки"
          aria-label="Настройки"
        >
          ⚙
        </button>
      </header>

      <div className="calc-servings">
        <label htmlFor="servings">Количество порций:</label>
        <input
          id="servings"
          type="number"
          className="calc-input calc-input--small"
          min={1}
          value={calc.servings}
          onChange={(e) => calc.setServings(Math.max(1, parseInt(e.target.value, 10) || 1))}
        />
      </div>

      <IngredientAdder onAdd={calc.addIngredient} compact={compact} />

      {calc.ingredients.length > 0 && (
        <>
          <section className="calc-ingredients-section">
            <h2 className="calc-section-title">Добавленные ингредиенты</h2>
            <div className="calc-ingredients-list">
              {calc.ingredients.map((i) => (
                <IngredientRow
                  key={i.id}
                  ingredient={i}
                  onAmountChange={calc.updateIngredientAmount}
                  onRemove={calc.removeIngredient}
                  compact={compact}
                />
              ))}
            </div>
          </section>

          <SummaryBlock
            summary={calc.summary}
            servings={calc.servings}
            compact={compact}
          />

          <ActionButtons
            ingredients={calc.ingredients}
            summary={calc.summary}
            servings={calc.servings}
            onClear={calc.clearAll}
            compact={compact}
          />
        </>
      )}

      <SettingsPanel isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}
