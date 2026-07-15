import { COLORS } from "../constants/colors";
import { ListRow } from "@toss/tds-mobile";
import React from "react";
import { getWeatherMessage } from "../utils/calculations";

export interface WeatherData {
  temperature: number; // °C
  humidity: number; // %
  condition: "Clear" | "Clouds" | "Rain" | "Snow" | "Loading";
}

interface WeatherWidgetProps {
  weather: WeatherData | null;
  isLoading: boolean;
  bonusWater: number; // 추가 권장 수분량 (mL)
  error?: string | null;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ weather, isLoading, bonusWater, error }) => {
  // 불쾌지수 계산식: 1.8 * T - 0.55 * (1 - H/100) * (1.8 * T - 26) + 32
  const calculateDiscomfortIndex = (temp: number, hum: number) => {
    return 1.8 * temp - 0.55 * (1 - hum / 100) * (1.8 * temp - 26) + 32;
  };

  const getDiscomfortLevel = (di: number) => {
    if (di < 68) return { label: "낮음 쾌적", color: COLORS.primary, emoji: "😌" }; // 파랑
    if (di < 75) return { label: "보통", color: COLORS.success, emoji: "🙂" }; // 초록
    if (di < 80) return { label: "높음", color: COLORS.warning, emoji: "😓" }; // 주황
    return { label: "매우 높음", color: COLORS.danger, emoji: "🥵" }; // 빨강
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case "Clear": return "☀️";
      case "Clouds": return "☁️";
      case "Rain": return "🌧️";
      case "Snow": return "❄️";
      default: return "⏳";
    }
  };

  if (isLoading) {
    return (
      <div style={{ backgroundColor: COLORS.bgChart, borderRadius: "16px", padding: "20px", marginBottom: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", marginBottom: "16px" }}>
          <div className="skeleton-box" style={{ width: "32px", height: "32px", borderRadius: "16px", marginRight: "12px" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div className="skeleton-box" style={{ width: "140px", height: "24px", borderRadius: "6px" }} />
            <div className="skeleton-box" style={{ width: "180px", height: "16px", borderRadius: "6px" }} />
          </div>
        </div>
        <div className="skeleton-box" style={{ width: "100%", height: "70px", borderRadius: "12px" }} />
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div style={{ backgroundColor: COLORS.bgChart, borderRadius: "16px", padding: "20px", marginBottom: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
          <span style={{ fontSize: "32px", marginRight: "12px" }}>🚫</span>
          <div>
            <h4 style={{ margin: 0, fontSize: "18px", color: COLORS.textTitle, fontWeight: "bold" }}>
              {error || "날씨 정보를 불러올 수 없습니다."}
            </h4>
            <span style={{ fontSize: "14px", color: COLORS.textSubtitle, marginTop: "4px", display: "inline-block" }}>
              날씨 기반 추가 수분량 추천이 비활성화되었습니다.
            </span>
          </div>
        </div>
      </div>
    );
  }

  const di = calculateDiscomfortIndex(weather.temperature, weather.humidity);
  const diLevel = getDiscomfortLevel(di);

  return (
    <div style={{ backgroundColor: COLORS.bgChart, borderRadius: "16px", padding: "20px", marginBottom: "24px" }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "16px" }}>
        <span style={{ fontSize: "32px", marginRight: "12px" }}>{getWeatherIcon(weather.condition)}</span>
        <div>
          <h4 style={{ margin: 0, fontSize: "20px", color: COLORS.textTitle, fontWeight: "bold" }}>
            {weather.temperature}°C, 습도 {weather.humidity}%
          </h4>
          <span style={{ fontSize: "14px", color: COLORS.textSubtitle, marginTop: "4px", display: "inline-block" }}>
            불쾌지수: {diLevel.emoji} <strong style={{ color: diLevel.color }}>{diLevel.label}</strong> ({di.toFixed(1)})
          </span>
        </div>
      </div>

      <div style={{ backgroundColor: COLORS.white, padding: "16px", borderRadius: "12px", border: "1px solid #F2F4F6" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "14px", color: COLORS.textSubtitle, fontWeight: 500 }}>
            🔥 날씨에 따른 추가 권장량
          </span>
          <span style={{ fontSize: "16px", color: COLORS.primary, fontWeight: "bold" }}>
            +{bonusWater} mL
          </span>
        </div>
        <p style={{ margin: "8px 0 0 0", fontSize: "13px", color: COLORS.textCaption, lineHeight: 1.4 }}>
          {getWeatherMessage(weather.temperature, weather.humidity)}
        </p>
      </div>
    </div>
  );
};
