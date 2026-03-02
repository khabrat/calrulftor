import { useState, useCallback, useMemo } from "react";
import type { Product } from "../data/productsDb";
import { convertToGrams, type Unit } from "../data/unitEquivalents";

export interface Ingredient {
  id: string;
  name: string;
  amount: number;
  unit: Unit;
  grams: number;
  caloriesPer100: number;
  proteinPer100: number;
  fatPer100: number;
  carbsPer100: number;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

export interface Summary {
  totalWeight: number;
  totalCalories: number;
  totalProtein: number;
  totalFat: number;
  totalCarbs: number;
  caloriesPer100g: number;
  proteinPer100g: number;
  fatPer100g: number;
  carbsPer100g: number;
  perServing: {
    calories: number;
    protein: number;
    fat: number;
    carbs: number;
  };
}

function generateId(): string {
  return crypto.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function useCalorieCalculator(initialServings = 1) {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [servings, setServings] = useState(initialServings);

  const addIngredient = useCallback(
    (product: Product, amount: number, unit: Unit) => {
      if (amount <= 0) return;
      const grams = convertToGrams(amount, unit, product.name);
      const ratio = grams / 100;
      const ingredient: Ingredient = {
        id: generateId(),
        name: product.name,
        amount,
        unit,
        grams,
        caloriesPer100: product.caloriesPer100,
        proteinPer100: product.proteinPer100,
        fatPer100: product.fatPer100,
        carbsPer100: product.carbsPer100,
        calories: Math.round(product.caloriesPer100 * ratio),
        protein: Math.round(product.proteinPer100 * ratio * 10) / 10,
        fat: Math.round(product.fatPer100 * ratio * 10) / 10,
        carbs: Math.round(product.carbsPer100 * ratio * 10) / 10,
      };
      setIngredients((prev) => [...prev, ingredient]);
    },
    []
  );

  const removeIngredient = useCallback((id: string) => {
    setIngredients((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateIngredientAmount = useCallback((id: string, amount: number) => {
    setIngredients((prev) =>
      prev.map((i) => {
        if (i.id !== id || amount <= 0) return i;
        const grams = convertToGrams(amount, i.unit, i.name);
        const ratio = grams / 100;
        return {
          ...i,
          amount,
          grams,
          calories: Math.round(i.caloriesPer100 * ratio),
          protein: Math.round(i.proteinPer100 * ratio * 10) / 10,
          fat: Math.round(i.fatPer100 * ratio * 10) / 10,
          carbs: Math.round(i.carbsPer100 * ratio * 10) / 10,
        };
      })
    );
  }, []);

  const clearAll = useCallback(() => {
    setIngredients([]);
  }, []);

  const setIngredientsFromList = useCallback(
    (list: { product: Product; amount: number; unit: Unit }[]) => {
      const newIngredients: Ingredient[] = list.map(({ product, amount, unit }) => {
        const grams = convertToGrams(amount, unit, product.name);
        const ratio = grams / 100;
        return {
          id: generateId(),
          name: product.name,
          amount,
          unit,
          grams,
          caloriesPer100: product.caloriesPer100,
          proteinPer100: product.proteinPer100,
          fatPer100: product.fatPer100,
          carbsPer100: product.carbsPer100,
          calories: Math.round(product.caloriesPer100 * ratio),
          protein: Math.round(product.proteinPer100 * ratio * 10) / 10,
          fat: Math.round(product.fatPer100 * ratio * 10) / 10,
          carbs: Math.round(product.carbsPer100 * ratio * 10) / 10,
        };
      });
      setIngredients(newIngredients);
    },
    []
  );

  const summary: Summary = useMemo(() => {
    const totalWeight = ingredients.reduce((s, i) => s + i.grams, 0);
    const totalCalories = ingredients.reduce((s, i) => s + i.calories, 0);
    const totalProtein = ingredients.reduce((s, i) => s + i.protein, 0);
    const totalFat = ingredients.reduce((s, i) => s + i.fat, 0);
    const totalCarbs = ingredients.reduce((s, i) => s + i.carbs, 0);

    const caloriesPer100g = totalWeight > 0 ? (totalCalories / totalWeight) * 100 : 0;
    const proteinPer100g = totalWeight > 0 ? (totalProtein / totalWeight) * 100 : 0;
    const fatPer100g = totalWeight > 0 ? (totalFat / totalWeight) * 100 : 0;
    const carbsPer100g = totalWeight > 0 ? (totalCarbs / totalWeight) * 100 : 0;

    const perServing =
      servings > 0
        ? {
            calories: Math.round(totalCalories / servings),
            protein: Math.round((totalProtein / servings) * 10) / 10,
            fat: Math.round((totalFat / servings) * 10) / 10,
            carbs: Math.round((totalCarbs / servings) * 10) / 10,
          }
        : { calories: 0, protein: 0, fat: 0, carbs: 0 };

    return {
      totalWeight: Math.round(totalWeight),
      totalCalories,
      totalProtein,
      totalFat,
      totalCarbs,
      caloriesPer100g: Math.round(caloriesPer100g),
      proteinPer100g: Math.round(proteinPer100g * 10) / 10,
      fatPer100g: Math.round(fatPer100g * 10) / 10,
      carbsPer100g: Math.round(carbsPer100g * 10) / 10,
      perServing,
    };
  }, [ingredients, servings]);

  return {
    ingredients,
    servings,
    setServings,
    addIngredient,
    removeIngredient,
    updateIngredientAmount,
    clearAll,
    setIngredientsFromList,
    summary,
  };
}
