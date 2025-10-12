import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";//
import { fetchWeather } from "../features/weather/weatherSlice";
import { API_URL, API_KEY } from "../cofig";

import searchIcon from "../assets/search.png";
import clearIcon from "../assets/clear.png";
import cloudsIcon from "../assets/clouds.png";
import rainIcon from "../assets/rain.png";
import drizzleIcon from "../assets/drizzle.png";
import humidityIcon from "../assets/humidity.png";
import mistIcon from "../assets/mist.png";
import snowIcon from "../assets/snow.png";
import windIcon from "../assets/wind.png";

function Home() {
  const [city, setCity] = useState("");
  const dispatch = useDispatch();//dispatch function to dispatch actions to the Redux store
  //useSelector hook to access the weather state from the Redux store
  const { data, loading, error } = useSelector((state) => state.weather);

  const handleSearch = () => {//dispatch the fetchWeather action with city name when search button is clicked
    if (!city.trim()) return; // Prevent empty search
    dispatch(fetchWeather(city.trim()));//dispatch of thunk action so that redux cam handle the async flow which dispatches pendiong, thwn fulfilled or rejected actions based on the api response
  };

  const getWeatherIcon = () => {
    if (!data) return clearIcon;//default icon is shown in case of no data 

    switch (data.weather[0].main) {
      case "Clouds":
        return cloudsIcon;
      case "Clear":
        return clearIcon;
      case "Drizzle":
        return drizzleIcon;
      case "Rain":
        return rainIcon;
      case "Mist":
        return mistIcon;
      case "Snow":
        return snowIcon;
      default:
        return rainIcon;
    }
  };

  return (
    <div className="card">
      <div className="search">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={handleSearch}>
          <img src={searchIcon} alt="search" />
        </button>
      </div>

      {loading && (
        <div className="loading">{/* to show loading indicator when fetching data */}
          <p>Loading...</p>
        </div>
      )}

      {error && (
        <div className="error">
          <p>{error}</p>
        </div>
      )}

      {data && !loading && !error && (
        <div className="weather">
          <img src={getWeatherIcon()} className="weather-icon" alt="weather" />
          <h1 className="temp">{Math.round(data.main.temp)}°C</h1>
          <h2 className="city">{data.name}</h2>

          <div className="details">
            <div className="col">
              <img src={humidityIcon} alt="humidity" />
              <div>
                <p className="humidity">{data.main.humidity}%</p>
                <p>Humidity</p>
              </div>
            </div>
            <div className="col">
              <img src={windIcon} alt="wind" />
              <div>
                <p className="wind">{data.wind.speed} km/hr</p>
                <p>Wind speed</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
