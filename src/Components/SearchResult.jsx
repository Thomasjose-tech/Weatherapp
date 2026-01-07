import React from "react";
import CardLayout from "./ui/CardLayout";

import Temperature from "../assets/images/temperature.svg";
import Eye from "../assets/images/eye.svg";
import ThermoMini from "../assets/images/temperature-mini.svg";
import Windy from "../assets/images/windy.svg";
import Water from "../assets/images/water.svg";
import Sunny from "../assets/images/sun.svg";
import Location from "../assets/images/location.svg";

const SearchResult = () => {

  // static daily forecast data
  const forecastData = [
    {
      date: "2025-06-02",
      day: "Monday",
      condition: "Sunny",
      tempRange: "18-28°C",
      icon: Sunny,
    },
    {
      date: "2025-06-03",
      day: "Tuesday",
      condition: "Sunny",
      tempRange: "18-28°C",
      icon: Sunny,
    },
    {
      date: "2025-06-04",
      day: "Wednesday",
      condition: "Sunny",
      tempRange: "18-28°C",
      icon: Sunny,
    },
  ];

  return (
    <div className="search-result-container-div">

      {/* Title */}
      <p className="forecast-title text-capitalize">
        Sunny
      </p>

      {/* Main Weather Card */}
      <CardLayout>
        <div className="weather-info-grid">

          {/* LEFT BLOCK */}
          <div className="left-block">
            <img src={Sunny} className="weather-icon" alt="weather" />

            <div className="flex items-center">
              <img src={Location} alt="location" />
              <p className="city-name">
                Pune, Maharashtra, India
              </p>
            </div>

            <p className="text-blue date-text">
              Today’s Jan 07
            </p>
          </div>

          {/* CENTER BLOCK */}
          <div className="center-block temp-container">
            <img
              src={Temperature}
              className="thermometer-img"
              alt="temperature"
            />

            <div>
              <p className="main-temp">28</p>
              <p>Sunny</p>
            </div>

            <p className="unit-symbol">°C</p>
          </div>

          {/* RIGHT BLOCK */}
          <div className="right-block">

            {/* first row */}
            <div className="info-row">
              <div className="weather-info-subtitle">
                <div className="flex">
                  <img src={Eye} />
                  <p className="weather-params-label">Visibility</p>
                </div>
                <p>10 km</p>
              </div>

              <p className="divider">|</p>

              <div className="weather-info-subtitle">
                <div className="flex">
                  <img src={ThermoMini} />
                  <p className="weather-params-label">Feels like</p>
                </div>
                <p>30°C</p>
              </div>
            </div>

            {/* second row */}
            <div className="info-row margin-top-24">
              <div className="weather-info-subtitle">
                <div className="flex">
                  <img src={Water} />
                  <p className="weather-params-label">Humidity</p>
                </div>
                <p>60%</p>
              </div>

              <p className="divider">|</p>

              <div className="weather-info-subtitle">
                <div className="flex">
                  <img src={Windy} />
                  <p className="weather-params-label">Wind</p>
                </div>
                <p>15 km/hr</p>
              </div>
            </div>

          </div>
        </div>
      </CardLayout>

      {/* DAILY FORECAST */}
      <p className="forecast-title margin-top-24">
        Daily <span className="text-blue">Forecast</span>
      </p>

      <div className="daily-forecast-section">
        {forecastData.map((item, index) => (
          <div className="day-forecast-container" key={index}>
            <p className="label-18">{item.day}</p>
            <img src={item.icon} className="weather-icon" />
            <p className="label-18 temp-range">
              {item.tempRange}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default SearchResult;
