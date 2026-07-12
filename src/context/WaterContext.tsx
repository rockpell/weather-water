import React, { createContext, useContext, useEffect, useState } from "react";

export interface UserProfile {
  height: number;
  weight: number;
  gender: "male" | "female";
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  intakeAmount: number; // in mL
}

export interface BeverageSettings {
  cup: number;
  bottle: number;
  coffee: number; // typically negative
}

interface WaterContextType {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => void;
  clearProfile: () => void;
  dailyLog: DailyLog;
  history: Record<string, number>;
  addIntake: (amount: number) => void;
  targetWater: number;
  resetIntake: () => void;
  beverageSettings: BeverageSettings;
  updateBeverageSettings: (settings: BeverageSettings) => void;
}

const WaterContext = createContext<WaterContextType | undefined>(undefined);

const getTodayString = () => {
  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, '0');
  const d = String(today.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const WaterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [history, setHistoryState] = useState<Record<string, number>>({});
  const [dailyLog, setDailyLogState] = useState<DailyLog>({
    date: getTodayString(),
    intakeAmount: 0,
  });
  const [beverageSettings, setBeverageSettingsState] = useState<BeverageSettings>({
    cup: 200,
    bottle: 500,
    coffee: -150,
  });

  // Calculate base target water based on gender and weight
  const [targetWater, setTargetWater] = useState<number>(0);

  useEffect(() => {
    // Load from LocalStorage on mount
    const savedProfile = localStorage.getItem("water_profile");
    if (savedProfile) {
      setProfileState(JSON.parse(savedProfile));
    }

    const savedBeverages = localStorage.getItem("water_beverages");
    if (savedBeverages) {
      setBeverageSettingsState(JSON.parse(savedBeverages));
    }

    const todayStr = getTodayString();
    let initialHistory: Record<string, number> = {};
    const savedHistory = localStorage.getItem("water_history");
    if (savedHistory) {
      initialHistory = JSON.parse(savedHistory);
      setHistoryState(initialHistory);
    }

    const savedLog = localStorage.getItem("water_daily_log");
    let currentIntake = 0;
    if (savedLog) {
      const parsedLog: DailyLog = JSON.parse(savedLog);
      if (parsedLog.date === todayStr) {
        currentIntake = parsedLog.intakeAmount;
      }
    }
    
    setDailyLogState({ date: todayStr, intakeAmount: currentIntake });
    
    if (initialHistory[todayStr] === undefined) {
      initialHistory[todayStr] = currentIntake;
      setHistoryState({ ...initialHistory });
      localStorage.setItem("water_history", JSON.stringify(initialHistory));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("water_daily_log", JSON.stringify(dailyLog));
  }, [dailyLog]);

  useEffect(() => {
    if (profile) {
      localStorage.setItem("water_profile", JSON.stringify(profile));
      // Base calculation: Male = 35mL/kg, Female = 30mL/kg
      const multiplier = profile.gender === "male" ? 35 : 30;
      setTargetWater(profile.weight * multiplier);
    }
  }, [profile]);

  const setProfile = (newProfile: UserProfile) => {
    setProfileState(newProfile);
  };

  const clearProfile = () => {
    localStorage.removeItem("water_profile");
    setProfileState(null);
  };

  const addIntake = (amount: number) => {
    setDailyLogState((prev) => {
      const newAmount = prev.intakeAmount + amount;
      
      setHistoryState((prevHistory) => {
        const newHistory = { ...prevHistory, [prev.date]: newAmount };
        localStorage.setItem("water_history", JSON.stringify(newHistory));
        return newHistory;
      });

      return { ...prev, intakeAmount: newAmount };
    });
  };

  const resetIntake = () => {
    setDailyLogState((prev) => {
      const todayStr = getTodayString();
      setHistoryState((prevHistory) => {
        const newHistory = { ...prevHistory, [todayStr]: 0 };
        localStorage.setItem("water_history", JSON.stringify(newHistory));
        return newHistory;
      });
      return {
        date: todayStr,
        intakeAmount: 0,
      };
    });
  };

  const updateBeverageSettings = (settings: BeverageSettings) => {
    setBeverageSettingsState(settings);
    localStorage.setItem("water_beverages", JSON.stringify(settings));
  };

  return (
    <WaterContext.Provider
      value={{ profile, setProfile, clearProfile, dailyLog, history, addIntake, targetWater, resetIntake, beverageSettings, updateBeverageSettings }}
    >
      {children}
    </WaterContext.Provider>
  );
};

export const useWaterContext = () => {
  const context = useContext(WaterContext);
  if (context === undefined) {
    throw new Error("useWaterContext must be used within a WaterProvider");
  }
  return context;
};
