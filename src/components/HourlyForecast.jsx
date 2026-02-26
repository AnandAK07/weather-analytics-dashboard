import React from 'react';

const HourlyForecast = ({ data, unit }) => {
  // data.list contains 3-hour intervals for 5 days (40 entries)
  // Show next 24 hours (8 entries)
  const hourly = data.list.slice(0, 8).map(item => ({
    time: new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    temp: item.main.temp,
    icon: item.weather[0].icon,
  }));

  return (
    <div className="mt-6">
      <h4 className="text-lg font-semibold mb-3">Hourly Forecast (Next 24h)</h4>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
        {hourly.map((hour, idx) => (
          <div key={idx} className="bg-gray-50 p-2 rounded text-center">
            <p className="text-xs text-gray-500">{hour.time}</p>
            <img
              src={`https://openweathermap.org/img/wn/${hour.icon}.png`}
              alt="weather"
              className="w-8 h-8 mx-auto"
            />
            <p className="text-sm font-medium">{Math.round(hour.temp)}°{unit === 'celsius' ? 'C' : 'F'}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;