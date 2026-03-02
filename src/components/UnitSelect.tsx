import { UNIT_LABELS, type Unit } from "../data/unitEquivalents";

interface UnitSelectProps {
  value: Unit;
  onChange: (u: Unit) => void;
  compact?: boolean;
}

const UNITS: Unit[] = ["g", "ml", "tbsp", "tsp", "pcs"];

export function UnitSelect({ value, onChange, compact }: UnitSelectProps) {
  return (
    <select
      className={`calc-select ${compact ? "calc--compact" : ""}`}
      value={value}
      onChange={(e) => onChange(e.target.value as Unit)}
    >
      {UNITS.map((u) => (
        <option key={u} value={u}>
          {UNIT_LABELS[u]}
        </option>
      ))}
    </select>
  );
}
