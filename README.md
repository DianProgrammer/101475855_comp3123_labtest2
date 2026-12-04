# Weather App

COMP3123 - Lab Test 2

Student ID: 101475855

## About Project

This is a simple weather app using React. User can search for a city and see the weather information.

## API

For this project I used Open-Meteo API. I used Geocoding API to find city location and Weather API to get weather information. No API key is needed.

## Technologies

I used React, Axios, RxJS, React Icons and CSS for this project.

## How to Run

First run `npm install` and then `npm run dev`.

## Features

User can search for different cities and see temperature, humidity, wind speed and other weather details. Icon and background color change based on weather condition.

If city is not found, the app shows an error message.

## Screenshots

### Toronto

Default city when app opens.

![Toronto](screenshots/toronto.png)

### Dubai

Weather information for Dubai.

![Dubai](screenshots/dubai.png)

### Tokyo

Weather information for Tokyo.

![Tokyo](screenshots/Tokyo.png)

### Error Message

City not found.

![Error](screenshots/error.png)

### Postman - Geocoding API

Getting city location.

![Geocoding](screenshots/postman-geocoding.png)

### Postman - Weather API

Getting weather information.

![Weather](screenshots/postman-weather.png)

## Notes

Toronto is the default city. Temperature is in Celsius. Weather conditions are grouped into simple categories.

## Live Website

https://101475855-comp3123-labtest2.vercel.app

![Vercel](screenshots/vercel.png)