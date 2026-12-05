# Weatherly – Responsive Multi-Page Weather App

Weatherly is a client-side React application that displays current weather information for six cities. It includes Home, About, and Contact routes, Celsius/Fahrenheit conversion, and browser Local Storage preferences.

## Technology and API choice
- React and Vite for the user interface and development workflow.
- React Router DOM for client-side navigation.
- Open-Meteo Geocoding API to find city coordinates.
- Open-Meteo Forecast API to retrieve current temperature, relative humidity, weather code, and local time.
- Browser Local Storage to retain the selected city and temperature unit.

Open-Meteo is used because its public forecast and geocoding endpoints can be accessed without an API key for this educational project.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Environment variables
No API key or environment variable is required for the public Open-Meteo endpoints used in this project.

## Features
- Routes: `/`, `/about`, `/contact`
- Global navigation without full-page reloads
- Default city: Kathmandu
- City options: Kathmandu, London, New York, Tokyo, Sydney, Dubai
- Current temperature, humidity, and readable weather condition
- Celsius/Fahrenheit conversion without another API request
- City and unit preferences saved in Local Storage
- Loading and error messages
- Responsive layout and explicitly associated form labels

## Project structure
```text
weatherly/
├── public/
├── src/
│   ├── components/
│   │   ├── CitySelector.jsx
│   │   ├── Navbar.jsx
│   │   ├── TemperatureToggle.jsx
│   │   └── WeatherCard.jsx
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── Home.jsx
│   ├── services/
│   │   └── weatherService.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## GitHub submission
Create a public repository named `weatherly`, upload the project files, and replace the repository placeholder in the report with your actual GitHub URL. Do not submit a made-up repository address.
