import { useEffect, useState } from 'react';
import { getForecast, WeatherData } from '../services/weatherService';
import { Cloud, Sun, CloudRain, Thermometer, Wind } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export function WeatherForecast({ city }: { city: string }) {
  const [forecast, setForecast] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = await getForecast(city);
      setForecast(data);
      setLoading(false);
    }
    load();
  }, [city]);

  if (loading) return (
    <div className="h-40 flex items-center justify-center bg-natural-highlight rounded-3xl animate-pulse">
      <div className="text-[10px] font-bold text-natural-muted uppercase tracking-widest">Gathering atmosphere data...</div>
    </div>
  );

  if (forecast.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 px-2">
        <h3 className="text-xl font-serif text-natural-ink-dark">Local Atmospheric State</h3>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {forecast.slice(0, 5).map((day, i) => (
          <div key={i} className="bg-white p-3 rounded-2xl border border-natural-border shadow-sm flex flex-col items-center text-center">
            <span className="text-[9px] font-bold text-natural-muted uppercase mb-2">
              {format(parseISO(day.date), 'EEE')}
            </span>
            <img 
              src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`} 
              alt={day.description}
              className="w-10 h-10 mb-1"
            />
            <span className="text-sm font-bold text-natural-ink-dark">{day.temp}°C</span>
            <span className="text-[8px] text-natural-muted capitalize truncate w-full">{day.description}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
