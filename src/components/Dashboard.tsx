import { COLORS } from "../constants/colors";
import { Button, ListRow, Top } from "@toss/tds-mobile";
import React from "react";
import confetti from "canvas-confetti";
import { useWaterContext } from "../context/WaterContext";
import { WeatherWidget, WeatherData } from "./WeatherWidget";
import { WaterProgress } from "./WaterProgress";
import { WaterDrinkButtons } from "./WaterDrinkButtons";
import { calculateWeatherBonus } from "../utils/calculations";
import { useWeather } from "../hooks/useWeather";
import { Analytics } from "@apps-in-toss/web-framework";

interface DashboardProps {
  onGoStats: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onGoStats }) => {
  const { profile, dailyLog, targetWater, addIntake, resetIntake, clearProfile, beverageSettings, updateBeverageSettings } = useWaterContext();

  const { weatherData, isWeatherLoading, weatherError } = useWeather();

  React.useEffect(() => {
    Analytics.screen({ log_name: "view_dashboard" });
  }, []);

  // 날씨 보너스 계산 (weatherData가 없으면 0)
  const weatherBonus = isWeatherLoading || !weatherData ? 0 : calculateWeatherBonus(weatherData.temperature); 
  const finalTargetWater = targetWater + weatherBonus;

  const handleDrink = (amount: number) => {
    const isAlreadyReached = dailyLog.intakeAmount >= finalTargetWater;
    addIntake(amount);
    
    Analytics.click({ log_name: "click_drink_button", amount });
    
    // 폭죽 이펙트: 새롭게 100%를 달성했을 때만 (수분이 줄었다가 다시 달성해도 터짐)
    if (amount > 0 && !isAlreadyReached && dailyLog.intakeAmount + amount >= finalTargetWater) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: [COLORS.primary, COLORS.success, COLORS.warning, COLORS.bgLight],
        zIndex: 9999
      });
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <div style={{ padding: "16px 24px", flex: 1, overflowY: "auto" }}>
        <p style={{ fontSize: "15px", color: COLORS.textSubtitle, marginTop: 0, marginBottom: "24px" }}>
          나만의 맞춤 수분 목표를 달성해보세요.
        </p>
        {/* Weather Widget */}
        <WeatherWidget 
          weather={weatherData} 
          isLoading={isWeatherLoading} 
          bonusWater={weatherBonus} 
          error={weatherError}
        />

        {/* Progress Display */}
        <WaterProgress targetWater={finalTargetWater} intakeAmount={dailyLog.intakeAmount} />

        {/* Drink Buttons */}
        <WaterDrinkButtons beverageSettings={beverageSettings} updateBeverageSettings={updateBeverageSettings} onDrink={handleDrink} />

        {import.meta.env.DEV && (
          <>
            <ListRow
              contents={
                <ListRow.Texts
                  type="1RowTypeA"
                  top="프로필 정보 (디버그용)"
                  topProps={{ color: "grey" }}
                />
              }
              right={<span style={{ fontSize: "15px", color: COLORS.textSubtitle }}>{profile?.height}cm / {profile?.weight}kg</span>}
            />
            <div style={{ marginTop: "16px", marginBottom: "8px" }}>
              <Button variant="weak" size="small" style={{ width: "100%" }} onClick={resetIntake}>
                오늘 기록 초기화 (디버그용)
              </Button>
            </div>
          </>
        )}

        <div style={{ marginTop: import.meta.env.DEV ? "0px" : "16px", marginBottom: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <Button size="large" style={{ width: "100%" }} onClick={() => { Analytics.click({ log_name: "click_go_statistics" }); onGoStats(); }}>
            주간 통계 보기
          </Button>
          <Button variant="weak" size="small" style={{ width: "100%" }} onClick={() => { Analytics.click({ log_name: "click_reset_profile" }); clearProfile(); }}>
            프로필 다시 설정
          </Button>
        </div>
      </div>
    </div>
  );
};

