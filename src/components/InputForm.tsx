import { COLORS } from "../constants/colors";
import { Button, Top } from "@toss/tds-mobile";
import React, { useState } from "react";
import { useWaterContext } from "../context/WaterContext";
import { Analytics } from "@apps-in-toss/web-framework";

export const InputForm: React.FC = () => {
  const { setProfile } = useWaterContext();
  const [height, setHeight] = useState<string>("174");
  const [weight, setWeight] = useState<string>("74");
  const [gender, setGender] = useState<"male" | "female">("male");

  const handleGenderChange = (newGender: "male" | "female") => {
    setGender(newGender);
    if (newGender === "female") {
      setHeight("161");
      setWeight("58");
    } else {
      setHeight("174");
      setWeight("74");
    }
  };

  React.useEffect(() => {
    Analytics.screen({ log_name: "view_input_form" });
  }, []);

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
      gender,
    });
    
    Analytics.click({ log_name: "submit_profile", height: parsedHeight, weight: parsedWeight, gender });
  };

  const isFormValid = height.trim() !== "" && weight.trim() !== "";

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <div style={{ padding: "16px 24px", flex: 1 }}>
        <p style={{ fontSize: "15px", color: COLORS.textSubtitle, marginTop: 0, marginBottom: "24px" }}>
          정확한 목표 수분량을 계산하기 위해<br />
          키와 몸무게, 성별을 알려주세요.
        </p>
        
        {/* 성별 선택 */}
        <div style={{ marginBottom: "24px" }}>
          <label style={{ fontSize: "15px", color: COLORS.textSubtitle, fontWeight: 600, display: "block", marginBottom: "8px" }}>
            성별
          </label>
          <div style={{ display: "flex", gap: "12px" }}>
            <Button
              style={{
                flex: 1,
                backgroundColor: gender === "male" ? COLORS.primary : COLORS.bgLight,
                color: gender === "male" ? COLORS.white : COLORS.textTitle,
              }}
              onClick={() => handleGenderChange("male")}
            >
              남성
            </Button>
            <Button
              style={{
                flex: 1,
                backgroundColor: gender === "female" ? COLORS.primary : COLORS.bgLight,
                color: gender === "female" ? COLORS.white : COLORS.textTitle,
              }}
              onClick={() => handleGenderChange("female")}
            >
              여성
            </Button>
          </div>
        </div>

        <div style={{ marginBottom: "24px" }}>
          <label style={{ fontSize: "15px", color: COLORS.textSubtitle, fontWeight: 600, display: "block", marginBottom: "8px" }}>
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
              backgroundColor: COLORS.bgChart,
              boxSizing: "border-box"
            }}
          />
        </div>

        <div>
          <label style={{ fontSize: "15px", color: COLORS.textSubtitle, fontWeight: 600, display: "block", marginBottom: "8px" }}>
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
              backgroundColor: COLORS.bgChart,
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

