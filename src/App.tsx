import { Asset, Button, Top } from "@toss/tds-mobile";
import "./App.css";
import { WaterProvider, useWaterContext } from "./context/WaterContext";
import { InputForm } from "./components/InputForm";
import { Dashboard } from "./components/Dashboard";

function AppContent() {
  const { profile } = useWaterContext();

  // Route based on profile existence
  if (!profile) {
    return <InputForm />;
  }

  return <Dashboard />;
}

function App() {
  return (
    <WaterProvider>
      <AppContent />
    </WaterProvider>
  );
}

export default App;
