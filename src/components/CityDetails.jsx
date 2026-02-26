import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getWeather } from "../features/weather/weatherSlice";
import ForecastChart from "./ForecastChart";
import HourlyForecast from "./HourlyForecast";
import { calculateDewPoint, mockUVIndex } from "../utils/weatherUtils";
import HourlyTempChart from "./HourlyTempChart";
import PrecipitationChart from "./PrecipitationChart";
import WindChart from "./WindChart";

const CityDetails = () => {
  const { cityName } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const weatherData = useSelector((state) => state.weather.data[cityName]);
  const unit = useSelector((state) => state.settings.unit);
  useEffect(() => {
    if (!weatherData || Date.now() - weatherData.timestamp > 60000) {
      dispatch(getWeather(cityName));
    }
  }, [cityName, dispatch, weatherData]);

  if (!weatherData) {
    return (
      <div className="min-h-screen bg-gray-100 p-6 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  const { current } = weatherData;
  const temp =
    unit === "celsius" ? current.main.temp : (current.main.temp * 9) / 5 + 32;
  const unitSymbol = unit === "celsius" ? "°C" : "°F";
  const isDay = current.weather[0].icon.endsWith("d");
  const uvIndex = mockUVIndex(current.weather[0].main, isDay);
  const dewPoint = calculateDewPoint(current.main.temp, current.main.humidity);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Back
        </button>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          {cityName} Details
        </h2>
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4">Current Weather</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500">Temperature</p>
              <p className="text-2xl font-bold">
                {temp.toFixed(1)} {unitSymbol}
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500">Pressure</p>
              <p className="text-2xl font-bold">{current.main.pressure} hPa</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500">Humidity</p>
              <p className="text-2xl font-bold">{current.main.humidity}%</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500">UV Index</p>
              <p className="text-2xl font-bold">{uvIndex}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4">Additional Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500">Dew Point</p>
              <p className="text-2xl font-bold">{dewPoint}°C</p>
            </div>
          </div>
        </div>

        {/* Hourly Forecast Grid */}
        <HourlyForecast data={weatherData.forecast} unit={unit} />

        <div className="bg-white rounded-xl shadow p-6 my-8">
          <h3 className="text-xl font-semibold mb-4">
            Hourly Temperature Trend
          </h3>
          <HourlyTempChart data={weatherData.forecast} unit={unit} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold mb-4">
              Precipitation (Daily)
            </h3>
            <PrecipitationChart data={weatherData.forecast} />
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold mb-4">
              Wind Speed (Next 24h)
            </h3>
            <WindChart data={weatherData.forecast} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-6 mt-8">
          <h3 className="text-xl font-semibold mb-4">5-Day Forecast</h3>
          <ForecastChart data={weatherData.forecast} unit={unit} />
        </div>
      </div>
    </div>
  );
};

export default CityDetails;
