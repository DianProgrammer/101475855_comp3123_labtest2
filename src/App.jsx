//import section
import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherDetails from './components/WeatherDetails';
import { weatherStream } from './services/weatherService';
import './App.css';

function App() {

    // We need city name for searching
    const [cityName, setCityName] = useState('Toronto');

    // Keep data from weather API
    const [weatherData, setWeatherData] = useState(null);

    // Keep error message
    const [error, setError] = useState('');

    // Get weather data for selected city
    function searchCity() {
        setError('');

        weatherStream(cityName).subscribe({
            next: (data) => {
                setWeatherData(data);
            },
            error: (err) => {
                setError(err.message);
                setWeatherData(null);
            }
        });
    }

    // Get Toronto weather when page opens
    useEffect(() => {
        const subscription = weatherStream('Toronto').subscribe({
            next: (data) => setWeatherData(data),
            error: (err) => setError(err.message)
        });

        return () => subscription.unsubscribe();
    }, []);

        return (
        <div className="app">
            <h1>Weather App</h1>

            {/* Show search section */}
            <SearchBar
                cityName={cityName}
                setCityName={setCityName}
                searchCity={searchCity}
            />

            {/* Show error if we have any */}
            {error && <p>{error}</p>}

            {/* Show weather information */}
            <WeatherDetails weatherData={weatherData} />
        </div>
    );
}

export default App;