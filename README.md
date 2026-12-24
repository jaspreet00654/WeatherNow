# WeatherNow – City Weather Dashboard

WeatherNow is a responsive city weather dashboard built with HTML5, CSS3, and vanilla JavaScript for the SkillMe Full Stack Engineer Internship.

The dashboard displays illustrative sample weather data, dynamically renders a seven-day forecast, supports Celsius/Fahrenheit temperature conversion, and provides interactive city-name search feedback. Weather values are static and are not connected to a live weather API.

## Project Objectives

- Build a polished dashboard using semantic HTML5 and modern CSS3.
- Dynamically render weather information using JavaScript.
- Organize weather data using JavaScript objects and arrays.
- Create reusable rendering and helper functions.
- Implement Celsius/Fahrenheit temperature conversion.
- Practise responsive layouts, accessibility, and DOM manipulation.

## Technologies Used

- HTML5
- CSS3 (custom properties, Flexbox, media queries)
- Vanilla JavaScript (ES6+)

No frameworks, third-party UI libraries, or weather APIs are used.

## Features

### Current Weather
- Displays sample current weather for Ludhiana.
- Shows temperature, weather condition, wind speed, and humidity.
- Dynamically updates the displayed city name when a user searches.

### Seven-Day Forecast
- Stores forecast information in a JavaScript array.
- Generates all seven forecast cards dynamically using JavaScript.
- Displays weekday, weather condition, weather emoji, and maximum/minimum temperatures.
- Uses a reusable forecast-card CSS class.

### Temperature Conversion
- Switches between Celsius (°C) and Fahrenheit (°F).
- Converts current temperature and all forecast temperatures.
- Uses a reusable Fahrenheit conversion helper function.
- Keeps original sample temperatures stored in Celsius.

### City Search
- Accepts a city name through the search form.
- Trims unnecessary spaces from user input.
- Displays a validation message when the search field is empty.
- Updates the displayed city name and provides sample-data feedback.
- Does not fetch actual weather information.
- Keeps the original sample weather values unchanged; only the displayed city name changes after searching.

### Responsive Design
- Responsive layout for desktop, tablet, and mobile screens.
- Uses Flexbox for layout.
- Supports horizontal forecast-card scrolling on smaller screens.
- Includes visible keyboard focus states and accessible labels.

## JavaScript Structure

The project uses the following main functions:

| Function | Purpose |
|---|---|
| `renderCurrent(data)` | Renders current weather information |
| `renderForecast(days)` | Dynamically creates seven forecast cards |
| `getWeatherEmoji(condition)` | Returns an emoji based on weather condition |
| `toFahrenheit(celsius)` | Converts Celsius to Fahrenheit |
| `formatTemperature(celsius)` | Formats temperature according to selected unit |

Weather information is maintained in the `sampleWeather` JavaScript object, which contains a `current` object and a `daily` array.

## Project Folder Structure

```text
WeatherNow/
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
└── screenshots/
    ├── desktop-dashboard.png
    ├── desktop-forecast.png
    ├── mobile-dashboard.jpeg
    └── mobile-forecast.jpeg
```

## Run Locally

1. Clone or download this repository.
2. Open the WeatherNow folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Interact with the dashboard and test the temperature toggle and city search.

No package installation or build step is required.

## Screenshots

### Desktop View

![WeatherNow Desktop Dashboard](screenshots/desktop-dashboard.png)

![WeatherNow Desktop Forecast](screenshots/desktop-forecast.png)

### Mobile View

![WeatherNow Mobile Dashboard](screenshots/mobile-dashboard.jpeg)

![WeatherNow Mobile Forecast](screenshots/mobile-forecast.jpeg)


### Week 2 Screenshots

**Desktop — Fahrenheit Conversion**

![Week 2 Desktop Fahrenheit](screenshots/week2-desktop-fahrenheit.png)

**City Search — Mohali**

![Week 2 City Search](screenshots/week2-city-search.jpeg)

**Mobile Dashboard**

![Week 2 Mobile Dashboard](screenshots/week%202-mobile.png)

## What I Learned

- Working with JavaScript objects and arrays.
- Selecting and updating HTML elements through the DOM.
- Dynamically generating HTML elements using JavaScript.
- Writing reusable functions for rendering and data conversion.
- Handling form submissions and input validation.
- Implementing Celsius/Fahrenheit conversion.
- Maintaining responsive layouts while adding JavaScript functionality.

## Future Improvements

- Integrate a weather API for real-time weather information.
- Add loading indicators and API error handling.
- Implement actual city-based weather searches.
- Explore geolocation-based weather information.

## Internship Attribution

Developed as part of the SkillMe Full Stack Engineer Internship – Week 1 and Week 2.

This project currently uses illustrative sample weather data and does not provide live weather forecasts.
