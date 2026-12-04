//import section 
import axios from 'axios';
import { defer } from 'rxjs';

// Get the location of city using city name
async function getCityWeather(cityName) {

    const cityResponse = await axios.get(
        'https://geocoding-api.open-meteo.com/v1/search',
        {
            params: {
                name: cityName,
                count: 1,
                language: 'en',
                format: 'json'
            }
        }
    );

    
    // Check if we have any result for city
    if (!cityResponse.data.results?.length) {
        throw new Error('City not found');
    }

    
    // We need the first city from results
    const selectedCity = cityResponse.data.results[0];

    // Get weather data using city location
    const weatherResponse = await axios.get(
        'https://api.open-meteo.com/v1/forecast',
        {
            params: {
                latitude: selectedCity.latitude,
                longitude: selectedCity.longitude,
                current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,surface_pressure,wind_speed_10m,wind_direction_10m',
                timezone: 'auto'
            }
        }
    );

        // Return city and weather information
    return {
        city: selectedCity,
        weather: weatherResponse.data
    };
}

// Make observable for getting weather data
export const weatherStream = (cityName) =>
    defer(() => getCityWeather(cityName));