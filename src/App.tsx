import { useState } from "react";
import { WaterProvider, useWaterContext } from "./context/WaterContext";
import { InputForm } from "./components/InputForm";
import { Dashboard } from "./components/Dashboard";
import { Statistics } from "./components/Statistics";
import "./App.css";

function AppContent() {
  const { profile } = useWaterContext();
  const [currentTab, setCurrentTab] = useState<"dashboard" | "statistics">("dashboard");

  if (!profile) {
    return <InputForm />;
  }

  if (currentTab === "statistics") {
    return <Statistics onBack={() => setCurrentTab("dashboard")} />;
  }

  return <Dashboard onGoStats={() => setCurrentTab("statistics")} />;
}

function App() {
  return (
    <WaterProvider>
      <AppContent />
    </WaterProvider>
  );
}

export default App;
