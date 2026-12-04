//import section 
import { WiDaySunny, WiNightClear, WiCloudy, WiRain, WiSnow, WiFog, WiThunderstorm } from 'react-icons/wi';
// Get weather data from App
function WeatherDetails({ weatherData }) {

    // Check if we have data
    if (!weatherData) {
        return null;
    }

    // Get city and weather information
    const city = weatherData.city;
    const current = weatherData.weather.current;

    // Set weather icon
    const code = current.weather_code;
    let icon;
    let condition;

    if (code === 0) {
        icon = current.is_day ? <WiDaySunny /> : <WiNightClear />;
        condition = 'Clear';
    } else if (code <= 3) {
        icon = <WiCloudy />;
        condition = 'Cloudy';
    } else if (code <= 48) {
        icon = <WiFog />;
        condition = 'Foggy';
    } else if (code <= 67 || (code >= 80 && code <= 82)) {
        icon = <WiRain />;
        condition = 'Rainy';
    } else if (code <= 86) {
        icon = <WiSnow />;
        condition = 'Snowy';
    } else {
        icon = <WiThunderstorm />;
        condition = 'Thunderstorm';
    }

    return (
        <div className={`weather-details ${condition.toLowerCase()}`}>

            {/* Show city and country */}
            <h2>{city.name}, {city.country}</h2>

            <div className="weather-icon">{icon}</div>
            <p>{condition}</p>

            {/* Show temperature */}
            <h1>{current.temperature_2m} °C</h1>

            <hr />

            {/* Show weather information */}
            <h3>Weather Details</h3>

            <p>Feels like: {current.apparent_temperature} °C</p>
            <p>Humidity: {current.relative_humidity_2m}%</p>
            <p>Wind speed: {current.wind_speed_10m} km/h</p>
            <p>Pressure: {current.surface_pressure} hPa</p>
            <p>Cloud cover: {current.cloud_cover}%</p>
            <p>Precipitation: {current.precipitation} mm</p>
            <p>Wind direction: {current.wind_direction_10m}°</p>
            <p>Latitude: {city.latitude}</p>
            <p>Longitude: {city.longitude}</p>
            <p>Time: {current.time}</p>
            <p>Day or night: {current.is_day ? 'Day' : 'Night'}</p>

        </div>
    );
}

// Export component
export default WeatherDetails;