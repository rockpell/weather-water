export interface WeatherResponse {
  temperature: number;
  humidity: number;
  condition: string;
}

interface CachedWeather {
  timestamp: number;
  data: WeatherResponse;
}

const CACHE_KEY = "weather_cache";
const CACHE_DURATION = 1000 * 60 * 30; // 30분 캐싱

export const fetchCurrentWeather = async (lat: number, lon: number): Promise<WeatherResponse> => {
  // 1. 캐시 확인
  const cached = localStorage.getItem(CACHE_KEY);
  if (cached) {
    try {
      const parsed: CachedWeather = JSON.parse(cached);
      if (Date.now() - parsed.timestamp < CACHE_DURATION) {
        return parsed.data; // 유효한 캐시가 있다면 API 호출 없이 바로 반환
      }
    } catch (e) {
      console.error("Failed to parse weather cache", e);
    }
  }

  // 2. API 키 확인
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (!API_KEY) {
    throw new Error('OpenWeather API Key is missing. Please set VITE_OPENWEATHER_API_KEY in .env');
  }

  // 3. API 호출
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch weather data');
  }

  const data = await response.json();
  const weatherResponse: WeatherResponse = {
    temperature: data.main.temp,
    humidity: data.main.humidity,
    condition: data.weather[0].main,
  };

  // 4. 새로운 데이터를 캐시에 저장
  localStorage.setItem(CACHE_KEY, JSON.stringify({
    timestamp: Date.now(),
    data: weatherResponse
  }));

  return weatherResponse;
};
