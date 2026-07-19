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
  const [weatherData, setWeatherData] = useState<WeatherResponse | null>(null);
  const [isWeatherLoading, setIsWeatherLoading] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    // 1. 캐시 확인부터 먼저 수행하여 불필요한 위치 접근(API)을 방지합니다.
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      try {
        const parsed: CachedWeather = JSON.parse(cached);
        if (Date.now() - parsed.timestamp < CACHE_DURATION) {
          setWeatherData(parsed.data);
          setIsWeatherLoading(false);
          return; // 캐시가 유효하면 여기서 종료
        }
      } catch (e) {
        console.error("Failed to parse weather cache", e);
      }
    }

    const loadWeather = async (lat: number, lon: number) => {
      // 2. 캐시가 만료되었거나 없을 때만 실제 API 호출
      try {
        const data = await fetchCurrentWeather(lat, lon);
        if (isMounted) {
          setWeatherData(data);
          setIsWeatherLoading(false);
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
                setWeatherError("위치를 확인할 수 없습니다. 브라우저/OS의 위치 서비스를 확인해주세요.");
                setIsWeatherLoading(false);
              }
            },
            {
              enableHighAccuracy: true,
              timeout: 15000,
              maximumAge: 0
            }
          );
        } else {
          if (isMounted) {
            setIsWeatherLoading(false);
            setWeatherError("위치 정보를 지원하지 않습니다.");
          }
        }
      }
    };

    fetchLocation();

    return () => { isMounted = false; };
  }, []);

  return { weatherData, isWeatherLoading, weatherError };
};
