import React from 'react';

interface WaterProgressProps {
  targetWater: number;
  intakeAmount: number;
}

export const WaterProgress: React.FC<WaterProgressProps> = ({ targetWater, intakeAmount }) => {
  const actualPercentage = (intakeAmount / targetWater) * 100;
  const progressWidth = Math.max(Math.min(actualPercentage, 100), 0);

  let progressColor = "#3182F6";
  if (actualPercentage >= 150) progressColor = "#F04452";
  else if (actualPercentage >= 100) progressColor = "#04C09E";
  else if (actualPercentage < 0) progressColor = "#F98600";

  return (
    <div style={{ backgroundColor: "#F2F4F6", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "32px" }}>
      <span style={{ fontSize: "16px", color: "#4E5968", fontWeight: 500, marginBottom: "8px" }}>오늘의 목표 수분량</span>
      <span style={{ fontSize: "32px", color: "#191F28", fontWeight: "bold" }}>{targetWater.toLocaleString()} mL</span>
      <span style={{ fontSize: "12px", color: "#8B95A1", marginTop: "8px", textAlign: "center", lineHeight: 1.4 }}>
        ※ 식사로 섭취하는 수분을 제외하고<br />순수하게 마셔야 할 물의 양이에요.
      </span>

      <div style={{ width: "100%", height: "16px", backgroundColor: "#E5E8EB", borderRadius: "8px", marginTop: "24px", overflow: "hidden" }}>
        <div style={{ width: `${progressWidth}%`, height: "100%", backgroundColor: progressColor, transition: "all 0.3s ease-in-out" }} />
      </div>
      
      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", marginTop: "8px" }}>
        <span style={{ fontSize: "14px", color: progressColor, fontWeight: "bold" }}>{intakeAmount.toLocaleString()} mL 마심</span>
        <span style={{ fontSize: "14px", color: actualPercentage > 100 || actualPercentage < 0 ? progressColor : "#8B95A1", fontWeight: actualPercentage > 100 || actualPercentage < 0 ? "bold" : "normal" }}>{actualPercentage.toFixed(0)}%</span>
      </div>

      {actualPercentage >= 150 && (
        <div style={{ marginTop: "16px", padding: "12px", backgroundColor: "rgba(240, 68, 82, 0.1)", borderRadius: "8px", width: "100%", boxSizing: "border-box" }}>
          <span style={{ fontSize: "13px", color: "#F04452", fontWeight: 600, display: "block", textAlign: "center", lineHeight: 1.4 }}>
            ⚠️ 너무 많은 수분을 섭취하셨습니다!<br/>단기간 과다 수분 섭취는 수분 중독을 유발할 수 있습니다.
          </span>
        </div>
      )}
      {actualPercentage < 0 && (
        <div style={{ marginTop: "16px", padding: "12px", backgroundColor: "rgba(249, 134, 0, 0.1)", borderRadius: "8px", width: "100%", boxSizing: "border-box" }}>
          <span style={{ fontSize: "13px", color: "#F98600", fontWeight: 600, display: "block", textAlign: "center", lineHeight: 1.4 }}>
            🚨 카페인으로 인해 수분이 빚지고 있어요!<br/>물을 서둘러 보충해 주세요.
          </span>
        </div>
      )}
    </div>
  );
};
