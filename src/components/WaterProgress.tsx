import { COLORS } from "../constants/colors";
import React from 'react';

interface WaterProgressProps {
  targetWater: number;
  intakeAmount: number;
}

export const WaterProgress: React.FC<WaterProgressProps> = ({ targetWater, intakeAmount }) => {
  const actualPercentage = (intakeAmount / targetWater) * 100;
  const progressWidth = Math.max(Math.min(actualPercentage, 100), 0);

  let progressColor: string = COLORS.primary;
  if (actualPercentage >= 150) progressColor = COLORS.danger;
  else if (actualPercentage >= 100) progressColor = COLORS.success;
  else if (actualPercentage < 0) progressColor = COLORS.warning;

  return (
    <div style={{ backgroundColor: COLORS.bgLight, borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "32px" }}>
      <span style={{ fontSize: "16px", color: COLORS.textSubtitle, fontWeight: 500, marginBottom: "8px" }}>오늘의 목표 수분량</span>
      <span style={{ fontSize: "32px", color: COLORS.textTitle, fontWeight: "bold" }}>{targetWater.toLocaleString()} mL</span>
      <span style={{ fontSize: "12px", color: COLORS.textCaption, marginTop: "8px", textAlign: "center", lineHeight: 1.4 }}>
        ※ 식사로 섭취하는 수분을 제외하고<br />순수하게 마셔야 할 물의 양이에요.
      </span>

      <div style={{ width: "100%", height: "16px", backgroundColor: COLORS.border, borderRadius: "8px", marginTop: "24px", overflow: "hidden" }}>
        <div style={{ width: `${progressWidth}%`, height: "100%", backgroundColor: progressColor, transition: "all 0.3s ease-in-out" }} />
      </div>
      
      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", marginTop: "8px" }}>
        <span style={{ fontSize: "14px", color: progressColor, fontWeight: "bold" }}>{intakeAmount.toLocaleString()} mL 마심</span>
        <span style={{ fontSize: "14px", color: actualPercentage > 100 || actualPercentage < 0 ? progressColor : COLORS.textCaption, fontWeight: actualPercentage > 100 || actualPercentage < 0 ? "bold" : "normal" }}>{actualPercentage.toFixed(0)}%</span>
      </div>

      {actualPercentage >= 150 && (
        <div style={{ marginTop: "16px", padding: "12px", backgroundColor: COLORS.dangerBgStrong, borderRadius: "8px", width: "100%", boxSizing: "border-box" }}>
          <span style={{ fontSize: "13px", color: COLORS.danger, fontWeight: 600, display: "block", textAlign: "center", lineHeight: 1.4 }}>
            ⚠️ 너무 많은 수분을 섭취하셨습니다!<br/>단기간 과다 수분 섭취는 수분 중독을 유발할 수 있습니다.
          </span>
        </div>
      )}
      {actualPercentage < 0 && (
        <div style={{ marginTop: "16px", padding: "12px", backgroundColor: COLORS.warningBg, borderRadius: "8px", width: "100%", boxSizing: "border-box" }}>
          <span style={{ fontSize: "13px", color: COLORS.warning, fontWeight: 600, display: "block", textAlign: "center", lineHeight: 1.4 }}>
            🚨 카페인으로 인해 수분이 빚지고 있어요!<br/>물을 서둘러 보충해 주세요.
          </span>
        </div>
      )}
    </div>
  );
};
