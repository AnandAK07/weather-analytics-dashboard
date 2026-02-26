import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

const WindChart = ({ data }) => {
  // Show wind speed for next 24 hours (or daily average)
  const hourly = data.list.slice(0, 8).map(item => ({
    time: new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit' }),
    speed: item.wind.speed,
    deg: item.wind.deg,
  }));

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={hourly}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="speed" stroke="#8884d8" name="Wind Speed (m/s)" />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default WindChart;