// src/fakeWeatherApi.js

export async function getWeather(city) {
  // mock data เฉยๆ ไว้เทสต์ UI
  // สมมติว่าอนาคตจะเปลี่ยนให้ไป fetch จาก API จริง
  console.log('calling fake api for city:', city);

  // delay ให้เหมือน call api จริง
  await new Promise((res) => setTimeout(res, 800));

  return {
    city: city || 'Bangkok',
    temp_c: 30,
    condition: 'Cloudy (fake)',
    source: 'fake-local',
  };
}
