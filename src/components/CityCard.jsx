import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removeFavorite } from '../features/favorites/favoritesSlice';

const CityCard = ({ city }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const data = useSelector(state => state.weather.data[city]?.current);
  const unit = useSelector(state => state.settings.unit);

  if (!data) {
    return (
      <div className="bg-white rounded-xl shadow p-6 animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      </div>
    );
  }

  const temp = unit === 'celsius' ? data.main.temp : (data.main.temp * 9/5) + 32;
  const unitSymbol = unit === 'celsius' ? '°C' : '°F';
  const weatherIcon = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${weatherIcon}@2x.png`;

  return (
    <div
      onClick={() => navigate(`/city/${city}`)}
      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer p-6 flex flex-col"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">{city}</h3>
          <p className="text-sm text-gray-500 capitalize">{data.weather[0].description}</p>
        </div>
        <img src={iconUrl} alt="weather icon" className="w-12 h-12" />
      </div>
      <div className="mt-4 flex justify-between items-end">
        <span className="text-3xl font-bold text-gray-900">
          {temp.toFixed(1)} {unitSymbol}
        </span>
        <div className="text-sm text-gray-600">
          <p>💧 {data.main.humidity}%</p>
          <p>💨 {data.wind.speed} m/s</p>
        </div>
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); dispatch(removeFavorite(city)); }}
        className="mt-4 self-end text-red-500 hover:text-red-700 text-sm font-medium"
      >
        Remove
      </button>
    </div>
  );
};

export default CityCard;