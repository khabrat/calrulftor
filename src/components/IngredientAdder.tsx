import { useState } from "react";
import type { Product } from "../data/productsDb";
import type { Unit } from "../data/unitEquivalents";
import { ProductSelect } from "./ProductSelect";
import { UnitSelect } from "./UnitSelect";
import { convertToGrams } from "../data/unitEquivalents";

interface IngredientAdderProps {
  onAdd: (product: Product, amount: number, unit: Unit) => void;
  compact?: boolean;
}

export function IngredientAdder({ onAdd, compact }: IngredientAdderProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [amount, setAmount] = useState(100);
  const [unit, setUnit] = useState<Unit>("g");

  const grams = product ? convertToGrams(amount, unit, product.name) : 0;
  const rowCalories = product ? Math.round((grams / 100) * product.caloriesPer100) : 0;

  const handleAdd = () => {
    if (!product || amount <= 0) return;
    onAdd(product, amount, unit);
    setAmount(100);
    setProduct(null);
  };

  return (
    <div className={`calc-adder ${compact ? "calc--compact" : ""}`}>
      <div className="calc-adder-row">
        <ProductSelect value={product} onChange={setProduct} compact={compact} />
        <div className="calc-adder-amount">
          <input
            type="number"
            className="calc-input calc-input--number"
            min={0.1}
            step={1}
            value={amount}
            onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
          />
          <UnitSelect value={unit} onChange={setUnit} compact={compact} />
        </div>
      </div>
      <div className="calc-adder-footer">
        <span className="calc-adder-preview">
          {product ? `${grams} г · ${rowCalories} ккал` : "—"}
        </span>
        <button
          type="button"
          className="calc-btn calc-btn--primary"
          onClick={handleAdd}
          disabled={!product || amount <= 0}
        >
          Добавить ингредиент
        </button>
      </div>
    </div>
  );
}
