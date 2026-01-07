import React, { useState } from "react";
import CardLayout from "./ui/CardLayout";

// icons & images
import Temperature from "../assets/images/temperature.svg";
import Eye from "../assets/images/eye.svg";
import Thermomini from "../assets/images/temperature-mini.svg";
import Windy from "../assets/images/windy.svg";
import water from "../assets/images/water.svg";
import Cloud from "../assets/images/cloud.svg";
import search from "../assets/images/search.svg";
import sunny from "../assets/images/sun.svg";

const DefaultScreen = () => {
  // ================= STATE =================
  const [city, setCity] = useState("");

  // ================= STATIC DATA =================
  const hardcodedData = {
    city: "London",
    date: "Wednesday 07/01/2026",
    temperature: 4,
    weatherCondition: "Partly Cloudy",
    visibility: 18,
    feelsLike: 1,
    humidity: 87,
    windSpeed: 10,
  };

  const staticSuggestions = [
    "Mumbai, Maharashtra, India",
    "Delhi, India",
    "Bengaluru, Karnataka, India",
    "Chennai, Tamil Nadu, India",
  ];

  return (
    <div className="home-main-div">
      <div className="default-home-container">

        {/* ================= LEFT CARD ================= */}
        <CardLayout>
          {/* City + Date */}
          <div className="default-card-city">
            <img src={sunny} alt="weather" />
            <div>
              <p className="city-name">{hardcodedData.city}</p>
              <p className="date-today">{hardcodedData.date}</p>
            </div>
          </div>

          {/* Temperature */}
          <div className="temp-container">
            <img
              src={Temperature}
              alt="temperature"
              className="thermometer-img"
            />
            <p className="temperature-value">
              {hardcodedData.temperature}
            </p>
            <p className="DefaultScreen-unit">°C</p>
          </div>

          <p className="text-capitalize">
            {hardcodedData.weatherCondition}
          </p>

          {/* Visibility + Feels Like */}
          <div className="weather-info-row">
            <div className="weather-info-subtitle">
              <div className="flex">
                <img src={Eye} alt="visibility" />
                <p className="weather-params-label">Visibility</p>
              </div>
              <p>{hardcodedData.visibility} km</p>
            </div>

            <p className="divider">|</p>

            <div className="weather-info-subtitle">
              <div className="flex">
                <img src={Thermomini} alt="feels-like" />
                <p className="weather-params-label">Feels Like</p>
              </div>
              <p>{hardcodedData.feelsLike}°C</p>
            </div>
          </div>

          {/* Humidity + Wind */}
          <div className="weather-info-row secondary">
            <div className="weather-info-subtitle">
              <div className="flex">
                <img src={water} alt="humidity" />
                <p className="weather-params-label">Humidity</p>
              </div>
              <p>{hardcodedData.humidity}%</p>
            </div>

            <p className="divider">|</p>

            <div className="weather-info-subtitle">
              <div className="flex">
                <img src={Windy} alt="wind" />
                <p className="weather-params-label">Wind</p>
              </div>
              <p>{hardcodedData.windSpeed} km/h</p>
            </div>
          </div>
        </CardLayout>

        {/* ================= RIGHT CARD ================= */}
        <CardLayout>
          <div className="search-card">
            <img src={Cloud} alt="cloud" />

            {/* Search box */}
            <div
              className={`search-city-container ${
                city.length > 0 ? "city-results" : ""
              }`}
            >
              <img
                src={search}
                alt="search"
                className="search-icon"
              />

              <input
                type="text"
                className="city-input"
                placeholder="Search City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            {/* Suggestions */}
            {city.length > 0 && (
              <div className="search-city-suggestions">
                {staticSuggestions
                  .filter((item) =>
                    item.toLowerCase().includes(city.toLowerCase())
                  )
                  .map((label, index) => (
                    <p
                      key={index}
                      className="suggested-label"
                      onClick={() => setCity(label)}
                    >
                      {label}
                    </p>
                  ))}
              </div>
            )}
          </div>
        </CardLayout>

      </div>
    </div>
  );
};

export default DefaultScreen;
