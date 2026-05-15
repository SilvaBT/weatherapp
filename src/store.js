import { configureStore, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const persistedTheme = localStorage.getItem("weather-theme") || "light";
const persistedUnit = localStorage.getItem("weather-unit") || "C";

export const fetchWeatherByQuery = createAsyncThunk(
  "weather/fetchByQuery",
  async (query, { rejectWithValue }) => {
    try {
      const response = await axios.get(BASE_URL, {
        params: {
          q: query,
          appid: API_KEY,
        },
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load weather");
    }
  }
);

export const fetchWeatherByCoords = createAsyncThunk(
  "weather/fetchByCoords",
  async ({ lat, lon }, { rejectWithValue }) => {
    try {
      const response = await axios.get(BASE_URL, {
        params: {
          lat,
          lon,
          appid: API_KEY,
        },
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load weather");
    }
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    weatherData: null,
    loading: false,
    error: null,
    theme: persistedTheme,
    unit: persistedUnit,
  },
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("weather-theme", state.theme);
    },
    toggleUnit(state) {
      state.unit = state.unit === "C" ? "F" : "C";
      localStorage.setItem("weather-unit", state.unit);
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherByQuery.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeatherByQuery.fulfilled, (state, action) => {
        state.loading = false;
        state.weatherData = action.payload;
      })
      .addCase(fetchWeatherByQuery.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchWeatherByCoords.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeatherByCoords.fulfilled, (state, action) => {
        state.loading = false;
        state.weatherData = action.payload;
      })
      .addCase(fetchWeatherByCoords.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { toggleTheme, toggleUnit, clearError } = weatherSlice.actions;

export const store = configureStore({
  reducer: {
    weather: weatherSlice.reducer,
  },
});
