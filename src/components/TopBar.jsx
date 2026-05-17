import { useState, useEffect } from 'react';
import { useClock } from '../hooks/useClock';
import '../styles/topbar.css';

export default function TopBar() {
  const { time, date } = useClock();
  const [weather, setWeather] = useState({ temp: '--', desc: 'SCANNING...' });

  useEffect(() => {
    const temps = [18, 22, 25, 19, 21];
    const descs = ['CLEAR', 'CLOUDY', 'OPTIMAL', 'STABLE'];
    const id = setInterval(() => {
      setWeather({
        temp: temps[Math.floor(Math.random() * temps.length)],
        desc: descs[Math.floor(Math.random() * descs.length)],
      });
    }, 8000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="topbar panel-border">
      <div className="topbar-left">
        <span className="topbar-time">{time}</span>
        <span className="topbar-date">{date}</span>
      </div>
      <div className="topbar-center">
        <span className="weather-icon">◈</span>
        <span className="weather-temp">{weather.temp}°C</span>
        <span className="weather-desc">{weather.desc}</span>
      </div>
      <div className="topbar-right">
        <span className="topbar-status">
          <span className="status-dot" />
          SIBI ONLINE
        </span>
      </div>
    </header>
  );
}
