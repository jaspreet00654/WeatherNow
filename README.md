# WeatherNow – City Weather Dashboard

WeatherNow is a responsive city weather dashboard built with HTML, CSS, and vanilla JavaScript for the SkillMe Full Stack Engineer internship. It presents clearly labelled sample weather for Ludhiana and a seven-day forecast; the values are static and are not live.

## Project objectives

- Build a polished dashboard using semantic HTML5 and modern CSS3.
- Present current conditions and a seven-day forecast with clear visual hierarchy.
- Practise responsive layouts, accessibility, and reusable CSS.
- Establish a lightweight JavaScript foundation for future iterations without introducing an API.

## Technologies used

- HTML5
- CSS3 (custom properties, Flexbox, and responsive media queries)
- Vanilla JavaScript

No frameworks, third-party UI libraries, or weather APIs are used.

## Features

- Responsive header, welcome section, and city search form.
- Accessible required city input with a visible label and keyboard focus states.
- Sample current weather for Ludhiana: 28°C, Partly Cloudy, 12 km/h wind, and 65% humidity.
- Seven forecast cards for Monday through Sunday.
- Horizontally scrollable forecast cards on tablet and mobile widths.
- Clear notices that sample data is illustrative and not live.
- Search input trimming and friendly future-search feedback; no weather lookup is performed.

## Project folder structure

```text
WeatherNow/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

## Run locally

1. Download or clone the project folder.
2. Open `index.html` in a modern web browser.
3. Optionally, use the VS Code Live Server extension to serve the folder locally.

The project has no package installation or build step.

## Screenshots

### Desktop View

![WeatherNow Desktop Dashboard](screenshots/desktop-dashboard.png)

![WeatherNow Desktop Forecast](screenshots/desktop-forecast.png)

### Mobile View

![WeatherNow Mobile Dashboard](screenshots/mobile-dashboard.jpeg)

![WeatherNow Mobile Forecast](screenshots/mobile-forecast.jpeg)


## What I learned

- Structuring a page with semantic HTML and accessible form labels.
- Building responsive layouts with Flexbox, CSS variables, and media queries.
- Keeping sample data clearly separate from future interactive behavior.

## Future improvements

- Connect a weather API in a later project week, with loading and error states.
- Add optional geolocation-based city selection.
- Add a Celsius/Fahrenheit unit toggle.

## Internship attribution

Created for the SkillMe Full Stack Engineer Internship, Week 1. This is a learning project and has not been published or submitted automatically.
