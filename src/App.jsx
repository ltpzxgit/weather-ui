// src/App.jsx
import { useState } from "react";
import "./App.css";
import { getWeather } from "./realWeatherApi";

// เปลี่ยน background ตาม condition
const getWeatherClass = (condition = "") => {
  const c = condition.toLowerCase();

  if (c.includes("clear")) return "bg-clear";
  if (c.includes("cloud")) return "bg-cloudy";
  if (c.includes("rain")) return "bg-rain";
  if (c.includes("snow")) return "bg-snow";

  return "bg-default";
};

// เปลี่ยน theme ของ card ตาม condition
const getWeatherCardClass = (condition = "") => {
  const c = condition.toLowerCase();

  if (c.includes("clear")) return "card-clear";
  if (c.includes("cloud")) return "card-cloudy";
  if (c.includes("rain")) return "card-rain";
  if (c.includes("snow")) return "card-snow";

  return "card-default";
};

// ใส่ emoji ตามสภาพอากาศ
const getWeatherEmoji = (condition = "") => {
  const c = condition.toLowerCase();
  if (c.includes("cloud")) return "☁️";
  if (c.includes("rain")) return "🌧️";
  if (c.includes("clear")) return "☀️";
  if (c.includes("snow")) return "❄️";
  return "🌦️";
};

// ทำให้ข้อความ condition ดูเรียบร้อยขึ้น
const formatCondition = (text = "") =>
  text.replace(/\b\w/g, (c) => c.toUpperCase());

function App() {
  const [city, setCity] = useState("Bangkok");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setData(null);

    try {
      const result = await getWeather(city.trim());
      setData(result);
    } catch (err) {
      console.error(err);
      setError("ดึงข้อมูลไม่สำเร็จ ลองใหม่อีกครั้งนะ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`app-bg ${
        data ? getWeatherClass(data.condition) : "bg-default"
      }`}
    >
      <div className="app-card">
        <div className="app-title">🌦 Weather Dashboard</div>
        <div className="app-desc">
          ค้นหาสภาพอากาศตามเมือง (ข้อมูลจาก OpenWeather)
        </div>

        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-row">
            <input
              className="search-input"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="เช่น Bangkok, Tokyo, London"
            />
            <button className="search-btn" type="submit" disabled={loading}>
              {loading ? "กำลังโหลด..." : "ค้นหา"}
            </button>
          </div>
        </form>

        {error && <div className="error-box">{error}</div>}

        {data && (
          <div
            key={data.city}
            className={`weather-card ${getWeatherCardClass(
              data.condition
            )}`}
          >
            <div className="weather-header">
              <div>
                <div className="weather-city">
                  {getWeatherEmoji(data.condition)} {data.city}
                </div>
                <div className="weather-source">
                  Source: {data.source}
                </div>
              </div>
              <div className="weather-temp">
                {data.temp_c.toFixed(1)}°C
              </div>
            </div>
            <div className="weather-condition">
              สภาพอากาศ: {formatCondition(data.condition)}
            </div>
          </div>
        )}

        {!data && !loading && !error && (
          <div className="empty-hint">
            🔍 ใส่ชื่อเมืองแล้วกด “ค้นหา” เพื่อดูสภาพอากาศ
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
