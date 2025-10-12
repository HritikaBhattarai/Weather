import { configureStore } from '@reduxjs/toolkit';
import weatherReducer from '../features/weather/weatherSlice';//weatherreducer to manage weatherrelated state from weatherSlice

//configureStore connect reducers and middleware to the Redux store(have reduxthunk by default)
export const store = configureStore({
  reducer: { //to combine multiple reducers if available
    weather: weatherReducer,
  },
});

export default store;
/*reducer is a function which takes the current state and an action and returns a new state based on the action type and payload */