import { Button, ListRow, Top } from "@toss/tds-mobile";
import React, { useState } from "react";
import confetti from "canvas-confetti";
import { useWaterContext } from "../context/WaterContext";
import { WeatherWidget, WeatherData } from "./WeatherWidget";

interface DashboardProps {
  onGoStats: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onGoStats }) => {
  const { profile, dailyLog, targetWater, addIntake, resetIntake, clearProfile, beverageSettings, updateBeverageSettings } = useWaterContext();

  const [isEditingBeverages, setIsEditingBeverages] = useState(false);
  const [tempBeverages, setTempBeverages] = useState(beverageSettings);

  // Mock Weather Data (API 연동 시 이곳의 상태를 실제 데이터로 업데이트합니다)
  const [weatherData, setWeatherData] = useState<WeatherData>({
    temperature: 28.5,
    humidity: 60,
    condition: "Clear",
  });
  const [isWeatherLoading, setIsWeatherLoading] = useState<boolean>(false); // 실제론 초기에 true로 시작

  // 날씨 보너스 계산 (임시 로직: 기온 25도 이상이거나 습도 70% 미만이면 +300mL)
  const weatherBonus = weatherData.temperature > 25 ? 300 : 0; 
  const finalTargetWater = targetWater + weatherBonus;

  const actualPercentage = (dailyLog.intakeAmount / finalTargetWater) * 100;
  const progressWidth = Math.max(Math.min(actualPercentage, 100), 0); // 0 밑으로 내려가지 않도록 보정

  let progressColor = "#3182F6"; // 기본 파랑
  if (actualPercentage >= 150) {
    progressColor = "#F04452"; // 과다 섭취 (빨강)
  } else if (actualPercentage >= 100) {
    progressColor = "#04C09E"; // 달성 (초록)
  } else if (actualPercentage < 0) {
    progressColor = "#F98600"; // 마이너스 상태 (주황)
  }

  const handleDrink = (amount: number) => {
    const isAlreadyReached = dailyLog.intakeAmount >= finalTargetWater;
    addIntake(amount);
    
    // 폭죽 이펙트: 새롭게 100%를 달성했을 때만 (수분이 줄었다가 다시 달성해도 터짐)
    if (amount > 0 && !isAlreadyReached && dailyLog.intakeAmount + amount >= finalTargetWater) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#3182F6', '#04C09E', '#F98600', '#F2F4F6'],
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
        <div style={{
          backgroundColor: "#F2F4F6",
          borderRadius: "16px",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: "32px"
        }}>
          <span style={{ fontSize: "16px", color: "#4E5968", fontWeight: 500, marginBottom: "8px" }}>
            오늘의 목표 수분량
          </span>
          <span style={{ fontSize: "32px", color: "#191F28", fontWeight: "bold" }}>
            {finalTargetWater.toLocaleString()} mL
          </span>
          <span style={{ fontSize: "12px", color: "#8B95A1", marginTop: "8px", textAlign: "center", lineHeight: 1.4 }}>
            ※ 식사로 섭취하는 수분을 제외하고<br />순수하게 마셔야 할 물의 양이에요.
          </span>

          {/* Progress Bar Container */}
          <div style={{ width: "100%", height: "16px", backgroundColor: "#E5E8EB", borderRadius: "8px", marginTop: "24px", overflow: "hidden" }}>
            <div style={{ 
              width: `${progressWidth}%`, 
              height: "100%", 
              backgroundColor: progressColor, 
              transition: "all 0.3s ease-in-out" 
            }} />
          </div>
          
          <div style={{ display: "flex", justifyContent: "space-between", width: "100%", marginTop: "8px" }}>
            <span style={{ fontSize: "14px", color: progressColor, fontWeight: "bold" }}>
              {dailyLog.intakeAmount.toLocaleString()} mL 마심
            </span>
            <span style={{ fontSize: "14px", color: actualPercentage > 100 || actualPercentage < 0 ? progressColor : "#8B95A1", fontWeight: actualPercentage > 100 || actualPercentage < 0 ? "bold" : "normal" }}>
              {actualPercentage.toFixed(0)}%
            </span>
          </div>

          {/* Warning for Excessive Intake */}
          {actualPercentage >= 150 && (
            <div style={{ marginTop: "16px", padding: "12px", backgroundColor: "rgba(240, 68, 82, 0.1)", borderRadius: "8px", width: "100%", boxSizing: "border-box" }}>
              <span style={{ fontSize: "13px", color: "#F04452", fontWeight: 600, display: "block", textAlign: "center", lineHeight: 1.4 }}>
                ⚠️ 너무 많은 수분을 섭취하셨습니다!<br/>단기간 과다 수분 섭취는 수분 중독을 유발할 수 있습니다.
              </span>
            </div>
          )}
          {/* Warning for Negative Intake */}
          {actualPercentage < 0 && (
            <div style={{ marginTop: "16px", padding: "12px", backgroundColor: "rgba(249, 134, 0, 0.1)", borderRadius: "8px", width: "100%", boxSizing: "border-box" }}>
              <span style={{ fontSize: "13px", color: "#F98600", fontWeight: 600, display: "block", textAlign: "center", lineHeight: 1.4 }}>
                🚨 카페인으로 인해 수분이 빚지고 있어요!<br/>물을 서둘러 보충해 주세요.
              </span>
            </div>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "0 0 16px 0" }}>
          <h3 style={{ fontSize: "20px", color: "#191F28", fontWeight: 700, margin: 0 }}>
            물 마시기 기록
          </h3>
          <span 
            style={{ fontSize: "14px", color: "#3182F6", fontWeight: 600, cursor: "pointer", padding: "4px 8px" }}
            onClick={() => {
              if (isEditingBeverages) {
                updateBeverageSettings(tempBeverages);
              }
              setIsEditingBeverages(!isEditingBeverages);
            }}
          >
            {isEditingBeverages ? "완료" : "용량 수정"}
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "32px" }}>
          
          {isEditingBeverages ? (
            <div style={{ display: "flex", flexDirection: "column", padding: "16px", backgroundColor: "#F2F4F6", borderRadius: "16px", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: "24px", marginBottom: "8px" }}>🥤</span>
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <input 
                  type="number" 
                  value={tempBeverages.cup} 
                  onChange={(e) => setTempBeverages({...tempBeverages, cup: Number(e.target.value)})}
                  style={{ width: "60px", textAlign: "center", padding: "4px", borderRadius: "4px", border: "1px solid #E5E8EB" }}
                /> <span style={{ fontSize: "13px", color: "#4E5968" }}>mL</span>
              </div>
            </div>
          ) : (
            <Button variant="weak" style={{ display: "flex", flexDirection: "column", padding: "16px", height: "auto" }} onClick={() => handleDrink(beverageSettings.cup)}>
              <span style={{ fontSize: "24px", marginBottom: "8px" }}>🥤</span>
              <span>종이컵 1잔 ({beverageSettings.cup}mL)</span>
            </Button>
          )}

          {isEditingBeverages ? (
            <div style={{ display: "flex", flexDirection: "column", padding: "16px", backgroundColor: "#F2F4F6", borderRadius: "16px", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: "24px", marginBottom: "8px" }}>🫙</span>
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <input 
                  type="number" 
                  value={tempBeverages.bottle} 
                  onChange={(e) => setTempBeverages({...tempBeverages, bottle: Number(e.target.value)})}
                  style={{ width: "60px", textAlign: "center", padding: "4px", borderRadius: "4px", border: "1px solid #E5E8EB" }}
                /> <span style={{ fontSize: "13px", color: "#4E5968" }}>mL</span>
              </div>
            </div>
          ) : (
            <Button variant="weak" style={{ display: "flex", flexDirection: "column", padding: "16px", height: "auto" }} onClick={() => handleDrink(beverageSettings.bottle)}>
              <span style={{ fontSize: "24px", marginBottom: "8px" }}>🫙</span>
              <span>생수 1병 ({beverageSettings.bottle}mL)</span>
            </Button>
          )}

          {isEditingBeverages ? (
            <div style={{ display: "flex", flexDirection: "column", padding: "16px", backgroundColor: "rgba(240, 68, 82, 0.05)", borderRadius: "16px", alignItems: "center", justifyContent: "center", gridColumn: "span 2" }}>
              <span style={{ fontSize: "24px", marginBottom: "8px" }}>☕️</span>
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <span style={{ color: "#F04452", fontSize: "13px", fontWeight: "600" }}>수분 손실 </span>
                <input 
                  type="number" 
                  value={tempBeverages.coffee} 
                  onChange={(e) => setTempBeverages({...tempBeverages, coffee: Number(e.target.value)})}
                  style={{ width: "60px", textAlign: "center", padding: "4px", borderRadius: "4px", border: "1px solid #F04452", color: "#F04452" }}
                /> <span style={{ color: "#F04452", fontSize: "13px" }}>mL</span>
              </div>
            </div>
          ) : (
            <Button variant="weak" style={{ display: "flex", flexDirection: "column", padding: "16px", height: "auto", gridColumn: "span 2", backgroundColor: "rgba(240, 68, 82, 0.05)" }} onClick={() => handleDrink(beverageSettings.coffee)}>
              <span style={{ fontSize: "24px", marginBottom: "8px" }}>☕️</span>
              <span style={{ color: "#F04452", fontWeight: "600" }}>커피/차 1잔 (수분 손실 {beverageSettings.coffee}mL)</span>
            </Button>
          )}

        </div>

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
              right={<span style={{ fontSize: "15px", color: "#4E5968" }}>{profile?.height}cm / {profile?.weight}kg</span>}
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

