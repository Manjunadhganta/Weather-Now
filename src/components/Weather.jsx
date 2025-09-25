import React, { useEffect, useRef, useState } from 'react';
import search_icon from '../assets/search.png';
import clear_icon from '../assets/clear.png';
import cloud_icon from '../assets/cloud.png';
import drizzle_icon from '../assets/drizzle.png';
import rain_icon from '../assets/rain.png';
import snow_icon from '../assets/snow.png';
import wind_icon from '../assets/wind.png';

const weatherDescriptions = {
  0: 'Clear Sky',
  1: 'Mainly Clear',
  2: 'Partly Cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing Rime Fog',
  51: 'Drizzle Light',
  53: 'Drizzle Moderate',
  55: 'Drizzle Dense',
  61: 'Rain Light',
  63: 'Rain Moderate',
  65: 'Rain Heavy',
  71: 'Snow Light',
  73: 'Snow Moderate',
  75: 'Snow Heavy',
  80: 'Rain Showers Light',
  81: 'Rain Showers Moderate',
  82: 'Rain Showers Violent',
  85: 'Snow Showers Light',
  86: 'Snow Showers Heavy',
};

const Weather = () => {
  const inputRef = useRef();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [weatherData, setWeatherData] = useState(false);
  const [loading, setLoading] = useState(false);

  const style = {
    weatherContainer:
      'place-self-center p-8 rounded-xl bg-gradient-to-tr from-[#0d54b7] to-[#0f66b2] flex flex-col items-center relative w-[300px]',
    searchContainer: 'flex gap-2 items-center relative w-full',
    inputBox:
      'p-2.5 text-[#626262] bg-white rounded-full w-full focus:outline-none',
    searchBox: 'w-10 p-2.5 rounded-full bg-white cursor-pointer flex-shrink-0',
    suggestionsBox:
      'absolute top-[42px] left-0 w-full bg-white rounded-md shadow-md z-10',
    suggestionItem: 'p-2 cursor-pointer hover:bg-gray-100',
    mainIcon: 'w-[120px] mt-6',
    temp: 'text-white text-[64px] mt-6',
    location: 'text-white text-[28px] mt-2',
    description: 'text-white text-[18px] mt-1 mb-4',
    bottomContainer: 'flex justify-between w-full text-white mt-4',
    bottomItem: 'flex items-center gap-2 text-[16px]',
    icon: 'w-[22px] h-[22px]',
    spinner: 'border-4 border-white border-t-transparent rounded-full w-12 h-12 animate-spin mt-8',
  };

  const getWeatherIcon = (code) => {
    if ([0].includes(code)) return clear_icon;
    if ([1, 2, 3].includes(code)) return cloud_icon;
    if ([45, 48].includes(code)) return drizzle_icon;
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return rain_icon;
    if ([71, 73, 75, 85, 86].includes(code)) return snow_icon;
    return clear_icon;
  };

  const fetchSuggestions = async (city) => {
    if (!city) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${city}&format=json&limit=3`
      );
      const data = await res.json();
      setSuggestions(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchWeather = async (city) => {
    if (!city) return;
    setLoading(true);
    setSuggestions([]);
    try {
      const resCoords = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${city}&format=json&limit=1`
      );
      const dataCoords = await resCoords.json();
      if (!dataCoords.length) throw new Error('City not found');

      const lat = dataCoords[0].lat;
      const lon = dataCoords[0].lon;

      const resWeather = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
      );
      const dataWeather = await resWeather.json();
      if (!dataWeather.current_weather) throw new Error('Weather not found');

      const icon = getWeatherIcon(dataWeather.current_weather.weathercode);
      setWeatherData({
        temperature: Math.floor(dataWeather.current_weather.temperature),
        location: city,
        windSpeed: dataWeather.current_weather.windspeed,
        windDirection: dataWeather.current_weather.winddirection,
        icon: icon,
        time: dataWeather.current_weather.time,
        description:
          weatherDescriptions[dataWeather.current_weather.weathercode] || 'Weather',
      });
    } catch (err) {
      console.error(err);
      setWeatherData(false);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather('London');
  }, []);

  return (
    <div className={style.weatherContainer}>
      <div className={style.searchContainer}>
        <input
          ref={inputRef}
          type='text'
          placeholder='Search city'
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            fetchSuggestions(e.target.value);
          }}
          className={style.inputBox}
        />
        <img
          src={search_icon}
          alt='Search'
          className={style.searchBox}
          onClick={() => fetchWeather(inputRef.current.value)}
        />
        {/* Suggestions */}
        {suggestions.length > 0 && (
          <div className={style.suggestionsBox}>
            {suggestions.map((s, index) => (
              <div
                key={index}
                className={style.suggestionItem}
                onClick={() => {
                  setQuery(s.display_name);
                  fetchWeather(s.display_name);
                }}
              >
                {s.display_name}
              </div>
            ))}
          </div>
        )}
      </div>

      {loading && <div className={style.spinner}></div>}

      {weatherData && !loading && (
        <>
          <img src={weatherData.icon} alt='' className={style.mainIcon} />
          <p className={style.temp}>{weatherData.temperature}°C</p>
          <p className={style.location}>{weatherData.location}</p>
          <p className={style.description}>{weatherData.description}</p>

          <div className={style.bottomContainer}>
            <div className={style.bottomItem}>
              <img src={wind_icon} alt='' className={style.icon} />
              <span>{weatherData.windSpeed} Km/h</span>
            </div>
            <div className={style.bottomItem}>
              <img src={wind_icon} alt='' className={style.icon} />
              <span>{weatherData.windDirection}°</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Weather;
