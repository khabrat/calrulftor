import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { CalculatorPage } from "./pages/CalculatorPage";
import "./App.css";

function AppContent() {
  const { resolvedTheme } = useTheme();
  return (
    <div className={`calc-root calc--${resolvedTheme}`}>
      <main className="calc-main">
        <CalculatorPage />
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
