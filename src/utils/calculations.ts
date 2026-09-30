export const calculateBaseTarget = (weight: number, _gender: 'male' | 'female' | string): number => {
  if (weight <= 0) return 0;
  // WHO 권장 수분 섭취량 (몸무게 * 30ml) 중
  // 식사로 섭취하는 수분(약 20%)을 제외한 80%만 물로 섭취하도록 계산
  return weight * 30 * 0.8;
};

export const calculateWeatherBonus = (temperature: number): number => {
  return temperature > 25 ? 300 : 0;
};

export const getWeatherMessage = (temp: number, hum: number): string => {
  if (temp >= 25 && hum >= 60) return "덥고 습해서 땀이 많이 나는 날씨예요! 수분 보충이 필수입니다.";
  if (temp >= 25 && hum < 40) return "덥고 건조한 날씨예요! 땀으로 빼앗긴 수분을 꼭 채워주세요.";
  if (temp >= 25) return "더운 날씨라 물을 더 마시는 게 좋아요!";
  if (temp < 10 && hum < 40) return "춥고 건조한 날씨예요. 호흡기를 위해 미지근한 물을 자주 마셔주세요.";
  if (hum < 40) return "건조한 날씨예요. 피부와 호흡기를 위해 물을 챙겨드세요.";
  return "날씨가 쾌적해서 기본 수분량만 채우셔도 충분해요.";
};
