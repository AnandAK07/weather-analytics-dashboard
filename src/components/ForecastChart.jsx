// import React from 'react';
// import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

// const ForecastChart = ({ data, unit }) => {
//   // Group forecast into daily min/max
//   const dailyData = data.list.reduce((acc, item) => {
//     const date = new Date(item.dt * 1000).toLocaleDateString();
//     if (!acc[date]) {
//       acc[date] = {
//         date,
//         tempMax: item.main.temp,
//         tempMin: item.main.temp,
//       };
//     } else {
//       acc[date].tempMax = Math.max(acc[date].tempMax, item.main.temp);
//       acc[date].tempMin = Math.min(acc[date].tempMin, item.main.temp);
//     }
//     return acc;
//   }, {});

//   const chartData = Object.values(dailyData).map(day => ({
//     date: day.date,
//     max: day.tempMax,
//     min: day.tempMin,
//   }));

//   return (
//     <ResponsiveContainer width="100%" height={300}>
//       <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
//         <CartesianGrid strokeDasharray="3 3" />
//         <XAxis dataKey="date" />
//         <YAxis />
//         <Tooltip />
//         <Line type="monotone" dataKey="max" stroke="#f59e0b" name="Max Temp" />
//         <Line type="monotone" dataKey="min" stroke="#3b82f6" name="Min Temp" />
//       </LineChart>
//     </ResponsiveContainer>
//   );
// };

// export default ForecastChart;
import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Brush } from 'recharts';

const ForecastChart = ({ data, unit }) => {
  const [days, setDays] = useState(5);

  // Group forecast into daily min/max
  const dailyData = data.list.reduce((acc, item) => {
    const date = new Date(item.dt * 1000).toLocaleDateString();
    if (!acc[date]) {
      acc[date] = {
        date,
        tempMax: item.main.temp,
        tempMin: item.main.temp,
      };
    } else {
      acc[date].tempMax = Math.max(acc[date].tempMax, item.main.temp);
      acc[date].tempMin = Math.min(acc[date].tempMin, item.main.temp);
    }
    return acc;
  }, {});

  let chartData = Object.values(dailyData);
  // Limit to selected days
  chartData = chartData.slice(0, days);

  return (
    <div>
      <div className="flex justify-end mb-4">
        <label className="text-sm text-gray-600 mr-2">Show days:</label>
        <select
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="border rounded px-2 py-1"
        >
          {[1,2,3,4,5].map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="tempMax" stroke="#f59e0b" name="Max Temp" />
          <Line type="monotone" dataKey="tempMin" stroke="#3b82f6" name="Min Temp" />
          <Brush dataKey="date" height={30} stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ForecastChart;