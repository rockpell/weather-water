import { COLORS } from "../constants/colors";
import { Top, Button } from "@toss/tds-mobile";
import React from "react";
import { useWaterContext } from "../context/WaterContext";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface StatisticsProps {
  onBack: () => void;
}

export const Statistics: React.FC<StatisticsProps> = ({ onBack }) => {
  const { history, targetWater } = useWaterContext();

  // Generate last 7 days data
  const data = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateStr = `${y}-${m}-${day}`;
    const displayDate = `${d.getMonth() + 1}/${d.getDate()}`;
    
    const amount = history[dateStr] || 0;
    data.push({
      date: displayDate,
      amount: amount,
      target: targetWater // simplified target logic for past days
    });
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ backgroundColor: COLORS.white, padding: "12px", border: "1px solid #E5E8EB", borderRadius: "8px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}>
          <p style={{ margin: "0 0 8px", fontWeight: "bold", color: COLORS.textSubtitle }}>{label}</p>
          <p style={{ margin: 0, color: COLORS.primary, fontWeight: "bold" }}>
            {payload[0].value.toLocaleString()} mL 마심
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Top
        title={<Top.TitleParagraph size={24}>주간 통계</Top.TitleParagraph>}
        subtitleBottom={
          <div style={{ marginTop: "8px" }}>
            <Top.SubtitleParagraph size={15}>
              지난 7일간의 수분 섭취량을 한눈에 확인하세요.
            </Top.SubtitleParagraph>
          </div>
        }
      />

      <div style={{ padding: "0 24px", flex: 1, overflowY: "auto" }}>
        <div style={{ width: "100%", height: 300, marginTop: "24px", backgroundColor: COLORS.bgChart, padding: "16px 0", borderRadius: "16px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={COLORS.border} />
              <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fill: COLORS.textCaption, fontSize: 12 }} dy={10} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: COLORS.textCaption, fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(49, 130, 246, 0.05)" }} />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]} maxBarSize={40}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.amount >= entry.target ? COLORS.success : COLORS.primary} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ marginTop: "32px", marginBottom: "24px" }}>
          <Button size="large" style={{ width: "100%" }} onClick={onBack}>
            대시보드로 돌아가기
          </Button>
        </div>
      </div>
    </div>
  );
};
