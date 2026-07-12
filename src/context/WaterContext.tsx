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

interface WaterContextType {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => void;
  clearProfile: () => void;
  dailyLog: DailyLog;
  addIntake: (amount: number) => void;
  targetWater: number;
  resetIntake: () => void;
}

const WaterContext = createContext<WaterContextType | undefined>(undefined);

const getTodayString = () => {
  const today = new Date();
  return `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
};

export const WaterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [dailyLog, setDailyLogState] = useState<DailyLog>({
    date: getTodayString(),
    intakeAmount: 0,
  });

  // Calculate base target water based on gender and weight
  const [targetWater, setTargetWater] = useState<number>(0);

  useEffect(() => {
    // Load from LocalStorage on mount
    const savedProfile = localStorage.getItem("water_profile");
    if (savedProfile) {
      setProfileState(JSON.parse(savedProfile));
    }

    const savedLog = localStorage.getItem("water_daily_log");
    if (savedLog) {
      const parsedLog: DailyLog = JSON.parse(savedLog);
      if (parsedLog.date === getTodayString()) {
        setDailyLogState(parsedLog);
      } else {
        // Reset if it's a new day
        setDailyLogState({ date: getTodayString(), intakeAmount: 0 });
      }
    }
  }, []);

  useEffect(() => {
    if (profile) {
      localStorage.setItem("water_profile", JSON.stringify(profile));
      // Base calculation: Male = 35mL/kg, Female = 30mL/kg
      const multiplier = profile.gender === "male" ? 35 : 30;
      setTargetWater(profile.weight * multiplier);
    }
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("water_daily_log", JSON.stringify(dailyLog));
  }, [dailyLog]);

  const setProfile = (newProfile: UserProfile) => {
    setProfileState(newProfile);
  };

  const clearProfile = () => {
    localStorage.removeItem("water_profile");
    setProfileState(null);
  };

  const addIntake = (amount: number) => {
    setDailyLogState((prev) => ({
      ...prev,
      intakeAmount: prev.intakeAmount + amount,
    }));
  };

  const resetIntake = () => {
    setDailyLogState({
      date: getTodayString(),
      intakeAmount: 0,
    });
  };

  return (
    <WaterContext.Provider
      value={{ profile, setProfile, clearProfile, dailyLog, addIntake, targetWater, resetIntake }}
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
