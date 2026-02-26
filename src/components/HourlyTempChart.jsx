import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

const HourlyTempChart = ({ data, unit }) => {
  const hourly = data.list.slice(0, 8).map(item => ({
    time: new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit' }),
    temp: item.main.temp,
  }));

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={hourly}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="temp" stroke="#ff7300" name="Temperature (°C)" />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default HourlyTempChart;