import { Button, ListRow, Top } from "@toss/tds-mobile";
import React from "react";
import { useWaterContext } from "../context/WaterContext";

export const Dashboard: React.FC = () => {
  const { profile, dailyLog, targetWater, addIntake, resetIntake } = useWaterContext();

  // For Week 1, Weather Bonus is 0. Will be implemented in Week 2.
  const weatherBonus = 0; 
  const finalTargetWater = targetWater + weatherBonus;

  const progressPercentage = Math.min((dailyLog.intakeAmount / finalTargetWater) * 100, 100);

  const handleDrink = (amount: number) => {
    addIntake(amount);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Top
        title={<Top.TitleParagraph size={24}>오늘 물 몇 잔?</Top.TitleParagraph>}
        subtitleBottom={
          <Top.SubtitleParagraph size={17}>
            나만의 맞춤 수분 목표를 달성해보세요.
          </Top.SubtitleParagraph>
        }
      />

      <div style={{ padding: "0 24px", marginTop: "16px", flex: 1, overflowY: "auto" }}>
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

          {/* Progress Bar Container */}
          <div style={{ width: "100%", height: "16px", backgroundColor: "#E5E8EB", borderRadius: "8px", marginTop: "24px", overflow: "hidden" }}>
            <div style={{ 
              width: `${progressPercentage}%`, 
              height: "100%", 
              backgroundColor: "#3182F6", 
              transition: "width 0.3s ease-in-out" 
            }} />
          </div>
          
          <div style={{ display: "flex", justifyContent: "space-between", width: "100%", marginTop: "8px" }}>
            <span style={{ fontSize: "14px", color: "#3182F6", fontWeight: "bold" }}>
              {dailyLog.intakeAmount.toLocaleString()} mL 마심
            </span>
            <span style={{ fontSize: "14px", color: "#8B95A1" }}>
              {progressPercentage.toFixed(0)}%
            </span>
          </div>
        </div>

        <h3 style={{ fontSize: "20px", color: "#191F28", fontWeight: 700, margin: "0 0 16px 0" }}>
          물 마시기 기록
        </h3>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "32px" }}>
          <Button variant="weak" style={{ display: "flex", flexDirection: "column", padding: "16px", height: "auto" }} onClick={() => handleDrink(200)}>
            <span style={{ fontSize: "24px", marginBottom: "8px" }}>🥤</span>
            <span>종이컵 1잔 (200mL)</span>
          </Button>
          <Button variant="weak" style={{ display: "flex", flexDirection: "column", padding: "16px", height: "auto" }} onClick={() => handleDrink(500)}>
            <span style={{ fontSize: "24px", marginBottom: "8px" }}>🫙</span>
            <span>생수 1병 (500mL)</span>
          </Button>
        </div>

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
        <Button variant="weak" size="small" style={{ width: "100%", marginTop: "16px" }} onClick={resetIntake}>
          오늘 기록 초기화
        </Button>
      </div>
    </div>
  );
};
