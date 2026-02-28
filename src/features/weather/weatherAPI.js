import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY; // Store in .env
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const fetchCurrentWeather = async (city) => {
  const response = await axios.get(`${BASE_URL}/weather`, {
    params: {
      q: city,
      appid: API_KEY,
      units: "metric", // we'll convert later based on settings
    },
  });
  return response.data;
};

export const fetchForecast = async (city) => {
  const response = await axios.get(`${BASE_URL}/forecast`, {
    params: {
      q: city,
      appid: API_KEY,
      units: "metric",
    },
  });
  return response.data;
};

// For autocomplete (OpenWeatherMap doesn't have free autocomplete, use a simple mock or another API)
export const searchCities = async (query) => {
  // You can use OpenWeatherMap's Geocoding API: http://api.openweathermap.org/geo/1.0/direct?q={city}&limit=5
  const response = await axios.get(
    "https://api.openweathermap.org/geo/1.0/direct",
    {
      params: {
        q: query,
        limit: 5,
        appid: API_KEY,
      },
    },
  );
  return response.data.map((city) => `${city.name}, ${city.country}`);
};
