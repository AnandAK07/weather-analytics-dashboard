import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

const PrecipitationChart = ({ data }) => {
  // Aggregate daily precipitation
  const dailyPrecip = data.list.reduce((acc, item) => {
    const date = new Date(item.dt * 1000).toLocaleDateString();
    const rain = item.rain ? item.rain['3h'] || 0 : 0;
    const snow = item.snow ? item.snow['3h'] || 0 : 0;
    const total = rain + snow;
    if (!acc[date]) {
      acc[date] = { date, precipitation: total };
    } else {
      acc[date].precipitation += total;
    }
    return acc;
  }, {});

  const chartData = Object.values(dailyPrecip);

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="precipitation" fill="#82ca9d" name="Precipitation (mm)" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default PrecipitationChart;