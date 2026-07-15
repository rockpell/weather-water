import { COLORS } from "../constants/colors";
import { Button, ListRow, Top } from "@toss/tds-mobile";
import React, { useState } from "react";
import confetti from "canvas-confetti";
import { useWaterContext } from "../context/WaterContext";
import { WeatherWidget, WeatherData } from "./WeatherWidget";
import { WaterProgress } from "./WaterProgress";
import { WaterDrinkButtons } from "./WaterDrinkButtons";
import { calculateWeatherBonus } from "../utils/calculations";

interface DashboardProps {
  onGoStats: () => void;
}

import { useEffect } from "react";
import { fetchCurrentWeather } from "../utils/weatherApi";

export const Dashboard: React.FC<DashboardProps> = ({ onGoStats }) => {
  const { profile, dailyLog, targetWater, addIntake, resetIntake, clearProfile, beverageSettings, updateBeverageSettings } = useWaterContext();

  const [weatherData, setWeatherData] = useState<WeatherData>({
    temperature: 0,
    humidity: 0,
    condition: "Loading",
  });
  const [isWeatherLoading, setIsWeatherLoading] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const data = await fetchCurrentWeather(position.coords.latitude, position.coords.longitude);
            if (isMounted) {
              setWeatherData(data as WeatherData);
              setIsWeatherLoading(false);
            }
          } catch (error) {
            if (isMounted) {
              console.error(error);
              setWeatherError("날씨 정보를 가져오지 못했습니다.");
              setIsWeatherLoading(false);
              setWeatherData({ temperature: 28, humidity: 60, condition: "Clear" }); // fallback
            }
          }
        },
        (error) => {
          if (isMounted) {
            console.error(error);
            setWeatherError("위치 권한이 거부되었습니다.");
            setIsWeatherLoading(false);
            setWeatherData({ temperature: 28, humidity: 60, condition: "Clear" }); // fallback
          }
        }
      );
    } else {
      setIsWeatherLoading(false);
      setWeatherError("위치 정보를 지원하지 않습니다.");
      setWeatherData({ temperature: 28, humidity: 60, condition: "Clear" }); // fallback
    }

    return () => { isMounted = false; };
  }, []);

  // 날씨 보너스 계산
  const weatherBonus = isWeatherLoading ? 0 : calculateWeatherBonus(weatherData.temperature); 
  const finalTargetWater = targetWater + weatherBonus;

  const handleDrink = (amount: number) => {
    const isAlreadyReached = dailyLog.intakeAmount >= finalTargetWater;
    addIntake(amount);
    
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
      <Top
        title={<Top.TitleParagraph size={24}>오늘 물 몇 잔?</Top.TitleParagraph>}
        subtitleBottom={
          <div style={{ marginTop: "8px" }}>
            <Top.SubtitleParagraph size={15}>
              나만의 맞춤 수분 목표를 달성해보세요.
            </Top.SubtitleParagraph>
          </div>
        }
      />

      <div style={{ padding: "0 24px", marginTop: "16px", flex: 1, overflowY: "auto" }}>
        {/* Weather Widget */}
        <WeatherWidget 
          weather={weatherData} 
          isLoading={isWeatherLoading} 
          bonusWater={weatherBonus} 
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
          <Button size="large" style={{ width: "100%" }} onClick={onGoStats}>
            주간 통계 보기
          </Button>
          <Button variant="weak" size="small" style={{ width: "100%" }} onClick={clearProfile}>
            프로필 다시 설정
          </Button>
        </div>
      </div>
    </div>
  );
};

