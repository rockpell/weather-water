export interface WeatherResponse {
  temperature: number;
  humidity: number;
  condition: string;
}

export const fetchCurrentWeather = async (lat: number, lon: number): Promise<WeatherResponse> => {
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
  
  if (!API_KEY) {
    throw new Error('OpenWeather API Key is missing. Please set VITE_OPENWEATHER_API_KEY in .env');
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch weather data');
  }

  const data = await response.json();
  
  return {
    temperature: data.main.temp,
    humidity: data.main.humidity,
    condition: data.weather[0].main,
  };
};
