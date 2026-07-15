import { useState, useEffect } from 'react';
import { fetchCurrentWeather, WeatherResponse } from '../api/weather';
import { Accuracy, getCurrentLocation } from '@apps-in-toss/web-framework';

interface CachedWeather {
  timestamp: number;
  data: WeatherResponse;
}

const CACHE_KEY = "weather_cache";
const CACHE_DURATION = 1000 * 60 * 30; // 30분 캐싱

export const useWeather = () => {
  const [weatherData, setWeatherData] = useState<WeatherResponse>({
    temperature: 0,
    humidity: 0,
    condition: "Loading",
  });
  const [isWeatherLoading, setIsWeatherLoading] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadWeather = async (lat: number, lon: number) => {
      // 1. 캐시 확인
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        try {
          const parsed: CachedWeather = JSON.parse(cached);
          if (Date.now() - parsed.timestamp < CACHE_DURATION) {
            if (isMounted) {
              setWeatherData(parsed.data);
              setIsWeatherLoading(false);
            }
            return;
          }
        } catch (e) {
          console.error("Failed to parse weather cache", e);
        }
      }

      // 2. API 호출
      try {
        const data = await fetchCurrentWeather(lat, lon);
        if (isMounted) {
          setWeatherData(data);
          setIsWeatherLoading(false);
          // 3. 새로운 데이터를 캐시에 저장
          localStorage.setItem(CACHE_KEY, JSON.stringify({
            timestamp: Date.now(),
            data: data
          }));
        }
      } catch (error) {
        if (isMounted) {
          console.error(error);
          setWeatherError("날씨 정보를 가져오지 못했습니다.");
          setIsWeatherLoading(false);
          setWeatherData({ temperature: 28, humidity: 60, condition: "Clear" }); // fallback
        }
      }
    };

    const fetchLocation = async () => {
      try {
        // 1. 우선 토스 앱 내장 브릿지(Native Bridge)를 통해 위치 권한 및 정보를 요청합니다.
        const position = await getCurrentLocation({ accuracy: Accuracy.Balanced });
        loadWeather(position.coords.latitude, position.coords.longitude);
      } catch (bridgeError) {
        // 2. 만약 토스 앱 외부 브라우저이거나 브릿지가 실패한 경우 웹 표준 API로 폴백(Fallback)합니다.
        if ("geolocation" in navigator) {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              loadWeather(position.coords.latitude, position.coords.longitude);
            },
            (error) => {
              if (isMounted) {
                console.error("Web Geolocation Error:", error);
                setWeatherError("위치 권한이 거부되었습니다.");
                setIsWeatherLoading(false);
                setWeatherData({ temperature: 28, humidity: 60, condition: "Clear" }); // fallback
              }
            }
          );
        } else {
          if (isMounted) {
            setIsWeatherLoading(false);
            setWeatherError("위치 정보를 지원하지 않습니다.");
            setWeatherData({ temperature: 28, humidity: 60, condition: "Clear" }); // fallback
          }
        }
      }
    };

    fetchLocation();

    return () => { isMounted = false; };
  }, []);

  return { weatherData, isWeatherLoading, weatherError };
};
