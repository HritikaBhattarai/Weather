import Home from "./components/Home";
import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchWeather } from './features/weather/weatherSlice';

function App() {
  return (
    <div>
      <Home />
    </div>
  );
}

export default App;
