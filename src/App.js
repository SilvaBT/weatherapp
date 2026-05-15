import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    fetchWeatherByCoords,
    fetchWeatherByQuery,
    toggleTheme,
    toggleUnit,
    clearError,
} from "./store";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

const App = () => {
    const dispatch = useDispatch();
    const { weatherData, loading, error, theme, unit } = useSelector(
        (state) => state.weather
    );

    useEffect(() => {
        if (!navigator.geolocation) {
            dispatch(fetchWeatherByQuery("New York"));
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                dispatch(
                    fetchWeatherByCoords({
                        lat: position.coords.latitude,
                        lon: position.coords.longitude,
                    })
                );
            },
            () => dispatch(fetchWeatherByQuery("New York")),
            { timeout: 8000 }
        );
    }, [dispatch]);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    return (
        <div className={`app app--${theme}`}>
            <div className="control-bar">
                <div className="control-group">
                    <button
                        type="button"
                        className="toggle-button"
                        onClick={() => dispatch(toggleTheme())}
                    >
                        {theme === "light" ? "Dark Mode" : "Light Mode"}
                    </button>
                    <button
                        type="button"
                        className="toggle-button"
                        onClick={() => dispatch(toggleUnit())}
                    >
                        Show °{unit === "C" ? "F" : "C"}
                    </button>
                </div>
                <div className="status-pill">
                    <span>{theme === "light" ? "Light Theme" : "Dark Theme"}</span>
                    <span>{unit === "C" ? "Celsius" : "Fahrenheit"}</span>
                </div>
            </div>

            <h1>Weather Application</h1>
            <SearchBar onSearch={(query) => dispatch(fetchWeatherByQuery(query))} />

            {loading && <div className="loading">Loading weather…</div>}

            {error && (
                <div className="error">
                    <span>{error}</span>
                    <button className="clear-error" onClick={() => dispatch(clearError())}>
                        Dismiss
                    </button>
                </div>
            )}

            {weatherData && <WeatherCard weatherData={weatherData} unit={unit} />}
        </div>
    );
};

export default App;