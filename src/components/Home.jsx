import React, {useState} from "react";//to make functional component with state
import { API_URL, API_KEY  } from "../config";       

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
    const [weather, setWeather] = useState(null);//null is declared to indicate no weather data available
    const [error, setError] = useState("");


const checkWeather = async () => {  /*here async allows to wait inside the function, declares asynchronous function checkWeather 
                                     where async allows using await inside it*/

   if(!city.trim()) { /*checks if the trimmed city is empty and function stops if invalid 
    city name is entered here trim removes any extra spaces at start or end of input*/

   setError("Please enter a city name");//message displayed incase of error

   setWeather(null);//using null will clear previous weather data

   return; //stop the function if input is invalid i.e prevent any empty requests and no api call done
   }
  setError("");//this is empty if user enter valid city then error disappears otherwise error is displayed

  try { // try if the code inside it runs with no errors then catch is ignored i.e. if no runtime error occurs otherwise jump to catch

    const response = await fetch(`${API_URL}${city.trim()}&appid=${API_KEY}`);//calls the weather api and others where await waits for the http response
   
  if (response.status === 404) {
    setError("Invalid city name");
    setWeather(null);
    return;
  }//if server return http 404 then it gives invalid city name, clear past weather

    const data = await response.json();//this read JSON body from the await response and provide the data i.e. converts API's JSON into javascript object

    if(!data || !data.main || !data.weather || data.weather.length === 0) { /*check if the api response is missing any required
      for (!data) the responde is null or not available (!data.main)missing weather info as temp,humi etc (!.weather) array is 
      missing (data.weather.length 0) array exists but empty if all these are true no weather display and show error*/
      
    setError("Weather data not available");
    setWeather(null);
    return; //stop func

  }

  setWeather({  //set weather state with needed info only
    name: data.name, //city name
    temp: Math.round(data.main.temp), //temp in rounded form
    humidity: data.main.humidity,
    wind: data.wind.speed,
    main: data.weather[0].main,/*data.weather is an array because the API can return multiple available weather conditions at 
once [0] means we take the 1st condition in the array, which is usually the main/current weatherand .main gives the short 
description like Rain,Clear etc and if longer description needed then in the place of main description to be added*/
  });

  } 
  
  catch(err) {//func will jump to this catch if any error in try part
    console.error("Fetch error:", err);
    setError("Something went wrong!");
    setWeather(null);
  }
};
 
const getWeatherIcon = () => { //to get correct weathericon on the basis of weather.main
    if(!weather) return clearIcon; //if nodata then clearimg shown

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

      {error && ( /*If there is an error, show the message if there’s no error, show nothing here conditional rendering is done
      to render a single element or component only if the given condition is true otherwise nothing is rendered*/
        <div className="error">
          <p>{error}</p>
        </div>
      )}

      {weather && ( //here if weather data exists then display the info below if no data then null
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
