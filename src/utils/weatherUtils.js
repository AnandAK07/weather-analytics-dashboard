// Magnus formula approximation
export const calculateDewPoint = (tempC, humidity) => {
  const a = 17.27;
  const b = 237.7;
  const alpha = (a * tempC) / (b + tempC) + Math.log(humidity / 100);
  const dew = (b * alpha) / (a - alpha);
  return isNaN(dew) ? 0 : parseFloat(dew.toFixed(1));
};

export const mockUVIndex = (weatherCondition, isDay) => {
  if (!isDay) return 0;
  // Simple mapping: clear sky -> high UV, clouds -> moderate, rain -> low
  const condition = weatherCondition.toLowerCase();
  if (condition.includes("clear")) return 8;
  if (condition.includes("cloud")) return 5;
  if (condition.includes("rain") || condition.includes("drizzle")) return 2;
  return 3; // default
};
