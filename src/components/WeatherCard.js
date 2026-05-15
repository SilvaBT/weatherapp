import React from "react";

const WeatherCard = ({ weatherData, unit = "C" }) => {
    if (!weatherData) return null;


    const {
        name,
        main: { temp, humidity, feels_like },
        weather,
        wind: { speed }
    } = weatherData;

    const celsiusTemp = temp - 273.15;
    const celsiusFeelsLike = feels_like - 273.15;
    const temperature =
        unit === "F"
            ? ((celsiusTemp * 9) / 5 + 32).toFixed(1)
            : celsiusTemp.toFixed(1);
    const feelsLike =
        unit === "F"
            ? ((celsiusFeelsLike * 9) / 5 + 32).toFixed(1)
            : celsiusFeelsLike.toFixed(1);
    const unitLabel = unit === "F" ? "°F" : "°C";

    return (
        <div className="weather-card">
            <h2>{name}</h2>
            <img 
                src={`http://openweathermap.org/img/w/${weather[0].icon}.png`}
                alt={weather[0].description}
            />
            <p>{weather[0].description}</p>
            <p>Temperature: {temperature} {unitLabel}</p>
            <div className="weather-info">
                <p>Feels Like: {feelsLike} {unitLabel}</p>
                <p>Humidity: {humidity}%</p>
                <p>Wind Speed: {speed} m/s</p>
            </div>
        </div>
    );
};

export default WeatherCard;
