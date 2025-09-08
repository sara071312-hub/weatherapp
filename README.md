# WeatherNow

A simple, responsive weather app using the OpenWeatherMap API with animated climate themes.

## Features
- Search by city name
- Use current location (geolocation)
- Temperature, humidity, wind, feels-like
- Condition text and icons
- Input validation and helpful errors
- Animated backgrounds for clear, clouds, rain, thunder, snow, mist

## Setup
1. Get a free API key at https://home.openweathermap.org/api_keys
2. Open `config.js` and set `OPENWEATHER_API_KEY`.

## Run locally
- Open `index.html` in your browser, or
- Serve locally if needed:
  - Python: `python -m http.server 8080`
  - Node: `npx serve -l 8080`

Then visit `http://localhost:8080`.

## Notes
- Units displayed: °C and km/h (converted in `app.js`).

License: MIT
