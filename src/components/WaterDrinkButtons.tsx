import React, { useState } from 'react';
import { Button } from '@toss/tds-mobile';
import { BeverageSettings } from '../context/WaterContext';

interface WaterDrinkButtonsProps {
  beverageSettings: BeverageSettings;
  updateBeverageSettings: (settings: BeverageSettings) => void;
  onDrink: (amount: number) => void;
}

export const WaterDrinkButtons: React.FC<WaterDrinkButtonsProps> = ({ beverageSettings, updateBeverageSettings, onDrink }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempSettings, setTempSettings] = useState(beverageSettings);

  const handleToggleEdit = () => {
    if (isEditing) {
      updateBeverageSettings(tempSettings);
    }
    setIsEditing(!isEditing);
  };

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "0 0 16px 0" }}>
        <h3 style={{ fontSize: "20px", color: "#191F28", fontWeight: 700, margin: 0 }}>물 마시기 기록</h3>
        <span style={{ fontSize: "14px", color: "#3182F6", fontWeight: 600, cursor: "pointer", padding: "4px 8px" }} onClick={handleToggleEdit}>
          {isEditing ? "완료" : "용량 수정"}
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "32px" }}>
        {/* Cup */}
        {isEditing ? (
          <div style={{ display: "flex", flexDirection: "column", padding: "16px", backgroundColor: "#F2F4F6", borderRadius: "16px", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: "24px", marginBottom: "8px" }}>🥤</span>
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <input type="number" value={tempSettings.cup} onChange={(e) => setTempSettings({...tempSettings, cup: Number(e.target.value)})} style={{ width: "60px", textAlign: "center", padding: "4px", borderRadius: "4px", border: "1px solid #E5E8EB" }} /> <span style={{ fontSize: "13px", color: "#4E5968" }}>mL</span>
            </div>
          </div>
        ) : (
          <Button variant="weak" style={{ display: "flex", flexDirection: "column", padding: "16px", height: "auto" }} onClick={() => onDrink(beverageSettings.cup)}>
            <span style={{ fontSize: "24px", marginBottom: "8px" }}>🥤</span>
            <span>한 컵 ({beverageSettings.cup}mL)</span>
          </Button>
        )}

        {/* Bottle */}
        {isEditing ? (
          <div style={{ display: "flex", flexDirection: "column", padding: "16px", backgroundColor: "#F2F4F6", borderRadius: "16px", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: "24px", marginBottom: "8px" }}>🫙</span>
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <input type="number" value={tempSettings.bottle} onChange={(e) => setTempSettings({...tempSettings, bottle: Number(e.target.value)})} style={{ width: "60px", textAlign: "center", padding: "4px", borderRadius: "4px", border: "1px solid #E5E8EB" }} /> <span style={{ fontSize: "13px", color: "#4E5968" }}>mL</span>
            </div>
          </div>
        ) : (
          <Button variant="weak" style={{ display: "flex", flexDirection: "column", padding: "16px", height: "auto" }} onClick={() => onDrink(beverageSettings.bottle)}>
            <span style={{ fontSize: "24px", marginBottom: "8px" }}>🫙</span>
            <span>한 병 ({beverageSettings.bottle}mL)</span>
          </Button>
        )}

        {/* Coffee */}
        {isEditing ? (
          <div style={{ display: "flex", flexDirection: "column", padding: "16px", backgroundColor: "rgba(240, 68, 82, 0.05)", borderRadius: "16px", alignItems: "center", justifyContent: "center", gridColumn: "span 2" }}>
            <span style={{ fontSize: "24px", marginBottom: "8px" }}>☕️</span>
            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <span style={{ color: "#F04452", fontSize: "13px", fontWeight: "600" }}>수분 손실 </span>
              <input type="number" value={tempSettings.coffee} onChange={(e) => setTempSettings({...tempSettings, coffee: Number(e.target.value)})} style={{ width: "60px", textAlign: "center", padding: "4px", borderRadius: "4px", border: "1px solid #F04452", color: "#F04452" }} /> <span style={{ color: "#F04452", fontSize: "13px" }}>mL</span>
            </div>
          </div>
        ) : (
          <Button variant="weak" style={{ display: "flex", flexDirection: "column", padding: "16px", height: "auto", gridColumn: "span 2", backgroundColor: "rgba(240, 68, 82, 0.05)" }} onClick={() => onDrink(beverageSettings.coffee)}>
            <span style={{ fontSize: "24px", marginBottom: "8px" }}>☕️</span>
            <span style={{ color: "#F04452", fontWeight: "600" }}>커피/차 1잔 (수분 손실 {beverageSettings.coffee}mL)</span>
          </Button>
        )}
      </div>
    </>
  );
};
