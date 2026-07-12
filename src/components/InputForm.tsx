import { Button, ListRow, Top } from "@toss/tds-mobile";
import React, { useState } from "react";
import { useWaterContext } from "../context/WaterContext";

export const InputForm: React.FC = () => {
  const { setProfile } = useWaterContext();
  const [height, setHeight] = useState<string>("");
  const [weight, setWeight] = useState<string>("");

  const handleSubmit = () => {
    const parsedHeight = parseFloat(height);
    const parsedWeight = parseFloat(weight);

    if (isNaN(parsedHeight) || isNaN(parsedWeight)) {
      alert("키와 몸무게를 올바른 숫자로 입력해주세요.");
      return;
    }

    setProfile({
      height: parsedHeight,
      weight: parsedWeight,
    });
  };

  const isFormValid = height.trim() !== "" && weight.trim() !== "";

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Top
        title={<Top.TitleParagraph size={24}>체격 정보 입력</Top.TitleParagraph>}
        subtitleBottom={
          <Top.SubtitleParagraph size={17}>
            정확한 목표 수분량을 계산하기 위해<br />
            키와 몸무게를 알려주세요.
          </Top.SubtitleParagraph>
        }
      />

      <div style={{ padding: "0 24px", marginTop: "24px", flex: 1 }}>
        <div style={{ marginBottom: "24px" }}>
          <label style={{ fontSize: "15px", color: "#4E5968", fontWeight: 600, display: "block", marginBottom: "8px" }}>
            키 (cm)
          </label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="예: 170"
            style={{
              width: "100%",
              padding: "16px",
              fontSize: "18px",
              borderRadius: "12px",
              border: "1px solid #E5E8EB",
              backgroundColor: "#F9FAFB",
              boxSizing: "border-box"
            }}
          />
        </div>

        <div>
          <label style={{ fontSize: "15px", color: "#4E5968", fontWeight: 600, display: "block", marginBottom: "8px" }}>
            몸무게 (kg)
          </label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="예: 65"
            style={{
              width: "100%",
              padding: "16px",
              fontSize: "18px",
              borderRadius: "12px",
              border: "1px solid #E5E8EB",
              backgroundColor: "#F9FAFB",
              boxSizing: "border-box"
            }}
          />
        </div>
      </div>

      <div style={{ padding: "24px" }}>
        <Button
          size="large"
          style={{ width: "100%" }}
          disabled={!isFormValid}
          onClick={handleSubmit}
        >
          계산하기
        </Button>
      </div>
    </div>
  );
};
