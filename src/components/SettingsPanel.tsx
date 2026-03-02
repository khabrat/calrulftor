import { useTheme, type Theme } from "../context/ThemeContext";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const { theme, setTheme, compact, setCompact } = useTheme();

  if (!isOpen) return null;

  return (
    <div className="calc-settings-overlay" onClick={onClose}>
      <div className="calc-settings-panel" onClick={(e) => e.stopPropagation()}>
        <div className="calc-settings-header">
          <h3>Настройки</h3>
          <button type="button" className="calc-btn calc-btn--icon" onClick={onClose} aria-label="Закрыть">
            ×
          </button>
        </div>
        <div className="calc-settings-body">
          <div className="calc-settings-group">
            <label className="calc-settings-label">Тема</label>
            <select
              className="calc-select"
              value={theme}
              onChange={(e) => setTheme(e.target.value as Theme)}
            >
              <option value="system">Системная</option>
              <option value="light">Светлая</option>
              <option value="dark">Тёмная</option>
            </select>
          </div>
          <div className="calc-settings-group">
            <label className="calc-settings-check">
              <input
                type="checkbox"
                checked={compact}
                onChange={(e) => setCompact(e.target.checked)}
              />
              Компактный вид
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
