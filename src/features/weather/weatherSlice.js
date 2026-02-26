import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchCurrentWeather, fetchForecast } from "./weatherAPI";
import { removeFavorite } from "../favorites/favoritesSlice";

export const getWeather = createAsyncThunk(
  "weather/getWeather",
  async (city, { dispatch, rejectWithValue }) => {
    try {
      const current = await fetchCurrentWeather(city);
      const forecast = await fetchForecast(city);
      return { city, current, forecast };
    } catch (error) {
      // If it's a 404 (city not found), remove from favorites
      if (error.response && error.response.status === 404) {
        dispatch(removeFavorite(city));
      }
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    data: {}, // key: city name -> { current, forecast }
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.data[action.payload.city] = {
          current: action.payload.current,
          forecast: action.payload.forecast,
          timestamp: Date.now(),
        };
      })
      .addCase(getWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default weatherSlice.reducer;
