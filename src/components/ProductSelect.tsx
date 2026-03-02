import { useState, useRef, useEffect } from "react";
import { searchProducts, type Product } from "../data/productsDb";

interface ProductSelectProps {
  value: Product | null;
  onChange: (product: Product) => void;
  placeholder?: string;
  compact?: boolean;
}

export function ProductSelect({ value, onChange, placeholder = "Выберите продукт", compact }: ProductSelectProps) {
  const [query, setQuery] = useState(value?.name ?? "");
  const [results, setResults] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(value?.name ?? "");
  }, [value?.name]);

  useEffect(() => {
    const list = searchProducts(query);
    setResults(list);
    setHighlightIndex(0);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (p: Product) => {
    onChange(p);
    setQuery(p.name);
    setOpen(false);
  };

  const handleItemMouseDown = (e: React.MouseEvent, p: Product) => {
    e.preventDefault();
    handleSelect(p);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "Enter") setOpen(true);
      return;
    }
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((i) => (i + 1) % results.length);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((i) => (i - 1 + results.length) % results.length);
      return;
    }
    if (e.key === "Enter" && results[highlightIndex]) {
      e.preventDefault();
      handleSelect(results[highlightIndex]);
    }
  };

  return (
    <div className={`calc-product-select ${compact ? "calc--compact" : ""}`} ref={containerRef}>
      <input
        type="text"
        className="calc-input"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        autoComplete="off"
      />
      {open && results.length > 0 && (
        <ul className="calc-dropdown" role="listbox">
          {results.map((p, i) => (
            <li
              key={p.name}
              role="option"
              aria-selected={i === highlightIndex}
              className={`calc-dropdown-item ${i === highlightIndex ? "calc--highlight" : ""}`}
              onMouseEnter={() => setHighlightIndex(i)}
              onMouseDown={(e) => handleItemMouseDown(e, p)}
            >
              {p.name} <span className="calc-dropdown-kcal">{p.caloriesPer100} ккал/100г</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
