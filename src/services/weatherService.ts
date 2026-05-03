import axios from 'axios';

const API_KEY = '44298e45f9d3c5f00ae5c4e47b7e332b';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export interface WeatherData {
  temp: number;
  description: string;
  icon: string;
  date: string;
}

export async function getForecast(city: string): Promise<WeatherData[]> {
  try {
    // First, get coordinates
    const geoRes = await axios.get(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`);
    if (geoRes.data.length === 0) return [];

    const { lat, lon } = geoRes.data[0];

    // Then get 5-day forecast
    const forecastRes = await axios.get(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
    
    // Filter to get one forecast per day (around noon)
    const dailyData = forecastRes.data.list.filter((item: any) => item.dt_txt.includes('12:00:00')).map((item: any) => ({
      temp: Math.round(item.main.temp),
      description: item.weather[0].description,
      icon: item.weather[0].icon,
      date: item.dt_txt.split(' ')[0]
    }));

    return dailyData;
  } catch (error) {
    console.error('Weather error:', error);
    return [];
  }
}
