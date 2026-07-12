export const calculateBaseTarget = (weight: number, gender: 'male' | 'female' | string): number => {
  if (weight <= 0) return 0;
  const multiplier = gender === 'male' ? 35 : 30;
  return weight * multiplier;
};

export const calculateWeatherBonus = (temperature: number): number => {
  return temperature > 25 ? 300 : 0;
};
