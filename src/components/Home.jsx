import React, {useState} from "react";
import { API_URL, API_KEY  } from "../cofig";       

//rendering images
import searchIcon from "../assets/search.png";
import clearIcon from "../assets/clear.png";
import cloudsIcon from "../assets/clouds.png";
import rainIcon from "../assets/rain.png";
import drizzleIcon from "../assets/drizzle.png";
import humidityIcon from "../assets/humidity.png";
import mistIcon from "../assets/mist.png";
import snowIcon from "../assets/snow.png";
import windIcon from "../assets/wind.png";

function Home(){
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);//null is used to indicate no weather data available
    const [error, setError] = useState("");


const checkWeather = async () => {  //here async allows to wait inside the function
   if(!city.trim()) { /*checks if the trimmed city is empty and function stops if invalid 
    city name is entered here trim removes any extra spaces at start or end of input*/
   setError("Please enter a city name");//shows the message in UI
   setWeather(null);//using null will clear previous weather data
   return; //stop the function if input is invalid
   }
  setError("");//this is empty if user enter valid city then error disappears otherwise error is displayed

  try {
    const response = await fetch(`${API_URL}${city.trim()}&appid=${API_KEY}`);

  if (response.status === 404) {
    setError("Invalid city name");
    setWeather(null);
    return;

  }

    const data = await response.json();

    if(!data || !data.main || !data.weather || !data.weather.length === 0) {
    setError("Weather data not available");
    setWeather(null);
    return;

  }

  setWeather({
    name: data.name,
    temp: Math.round(data.main.temp),
    humidity: data.main.humidity,
    wind: data.wind.speed,
    main: data.weather[0].main,
  });

  } 
  
  catch(err) {
    console.error("Fetch error:", err);
    setError("Something went wrong!");
    setWeather(null);
  }
};
 
const getWeatherIcon = () => {
    if(!weather) return rainIcon;

    switch (weather.main) {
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

    return(
        <div className="card">
            <div className="search">
                <input type ="text" onChange={(event) => setCity(event.target.value)} placeholder="Enter city name" value={city} />
 <button onClick={checkWeather}>
          <img src={searchIcon} alt="search" />
        </button>
      </div>

      {error && (
        <div className="error">
          <p>{error}</p>
        </div>
      )}

      {weather && (
        <div className="weather">
          <img src={getWeatherIcon()} className="weather-icon" alt="weather" />
          <h1 className="temp">{weather.temp}°C</h1>
          <h2 className="city">{weather.name}</h2>

          <div className="details">
            <div className="col">
              <img src={humidityIcon} alt="humidity" />
              <div>
                <p className="humidity">{weather.humidity}%</p>
                <p>Humidity</p>
              </div>
            </div>
            <div className="col">
              <img src={windIcon} alt="wind" />
              <div>
                <p className="wind">{weather.wind} km/hr</p>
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
