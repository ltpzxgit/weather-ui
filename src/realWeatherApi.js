// src/realWeatherApi.js

/**
 * เรียก Weather API จาก backend ของเรา
 * (ที่ต่อกับ OpenWeatherMap อีกที)
 */
export async function getWeather(city) {
  if (!city) {
    throw new Error('city is required');
  }

  // ตอน dev: default = localhost:3000
  const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

  const url = `${BASE_URL}/weather?city=${encodeURIComponent(city)}`;

  const response = await fetch(url);

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || 'Failed to fetch weather');
  }

  const data = await response.json();

  // แปลงให้หน้าตาเหมือน fake API ที่ UI ใช้อยู่
  return {
    city: data.city,
    temp_c: data.temperature_c,
    condition: data.condition,
    source: data.source,
  };
}
