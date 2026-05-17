import { useState, useEffect } from 'react';

export function useSystemStats(intervalMs = 2000) {
  const [stats, setStats] = useState({
    cpu: 0,
    ram: 0,
    ramUsed: 0,
    ramTotal: 0,
    network: 'ONLINE',
    battery: null,
  });

  useEffect(() => {
    const fetchStats = async () => {
      let electronStats = {};
      if (window.sibiAPI?.getSystemStats) {
        electronStats = await window.sibiAPI.getSystemStats();
      }
      let battery = null;
      if (navigator.getBattery) {
        try {
          const bat = await navigator.getBattery();
          battery = {
            level: Math.round(bat.level * 100),
            charging: bat.charging,
          };
        } catch {
          battery = { level: 100, charging: true };
        }
      }
      setStats((prev) => ({
        ...prev,
        ...electronStats,
        battery: battery ?? prev.battery ?? { level: 100, charging: true },
      }));
    };

    fetchStats();
    const id = setInterval(fetchStats, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return stats;
}
