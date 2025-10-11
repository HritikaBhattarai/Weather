import { configureStore } from '@reduxjs/toolkit';
import weatherReducer from '../features/weather/weatherSlice'; // ✅ default import

export const store = configureStore({
  reducer: {
    weather: weatherReducer,
  },
});

export default store;
