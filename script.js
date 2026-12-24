
"use strict";

// ==========================================
// 1. SAMPLE WEATHER DATA
// ==========================================

const sampleWeather = {
    current: {
        city: "Ludhiana",
        temperatureC: 28,
        condition: "Partly Cloudy",
        windSpeed: 12,
        humidity: 65
    },

    daily: [
        {
            date: "2026-12-21",
            condition: "Sunny",
            maxC: 30,
            minC: 20
        },
        {
            date: "2026-12-22",
            condition: "Partly Cloudy",
            maxC: 28,
            minC: 19
        },
        {
            date: "2026-12-23",
            condition: "Rainy",
            maxC: 25,
            minC: 18
        },
        {
            date: "2026-12-24",
            condition: "Cloudy",
            maxC: 26,
            minC: 19
        },
        {
            date: "2026-12-25",
            condition: "Sunny",
            maxC: 31,
            minC: 21
        },
        {
            date: "2026-12-26",
            condition: "Partly Cloudy",
            maxC: 29,
            minC: 20
        },
        {
            date: "2026-12-27",
            condition: "Sunny",
            maxC: 32,
            minC: 22
        }
    ]
};


// ==========================================
// 2. SELECT HTML ELEMENTS
// ==========================================

const searchForm = document.querySelector(".search-form");
const cityInput = document.querySelector("#city-search");
const searchMessage = document.querySelector("#search-message");

const cityNameElement = document.querySelector(".city-name");
const weatherConditionElement = document.querySelector(".weather-condition");
const temperatureElement = document.querySelector(".temperature");
const weatherIconElement = document.querySelector(".weather-icon");

const weatherCard = document.querySelector(".weather-card");
const detailValues = document.querySelectorAll(".detail-value");

const forecastList = document.querySelector(".forecast-list");
const currentWeatherHeading = document.querySelector(
    ".current-weather-section .section-heading"
);


// ==========================================
// 3. TEMPERATURE UNIT
// ==========================================

let unit = "C";
let displayedCity = sampleWeather.current.city;


// ==========================================
// 4. TEMPERATURE CONVERSION
// ==========================================

function toFahrenheit(celsius) {
    return Math.round((celsius * 9) / 5 + 32);
}

function formatTemperature(celsius) {
    const temperature =
        unit === "F" ? toFahrenheit(celsius) : Math.round(celsius);

    return `${temperature}°${unit}`;
}


// ==========================================
// 5. WEATHER EMOJI HELPER
// ==========================================

function getWeatherEmoji(condition) {
    const weather = condition.toLowerCase();

    if (weather.includes("partly")) {
        return "🌤️";
    }

    if (weather.includes("rain") || weather.includes("shower")) {
        return "🌧️";
    }

    if (weather.includes("cloud")) {
        return "☁️";
    }

    if (weather.includes("sun") || weather.includes("clear")) {
        return "☀️";
    }

    return "🌡️";
}


// ==========================================
// 6. RENDER CURRENT WEATHER
// ==========================================

function renderCurrent(data) {
    cityNameElement.textContent = data.city;

    weatherConditionElement.textContent = data.condition;

   const displayedTemperature =
    unit === "F"
        ? toFahrenheit(data.temperatureC)
        : Math.round(data.temperatureC);

temperatureElement.textContent = `${displayedTemperature}`;

const temperatureUnit = document.createElement("span");
temperatureUnit.textContent = `°${unit}`;

temperatureElement.appendChild(temperatureUnit);

    weatherIconElement.textContent = getWeatherEmoji(data.condition);
    weatherIconElement.setAttribute("aria-label", data.condition);

    detailValues[0].textContent = `${data.windSpeed} km/h`;
    detailValues[1].textContent = `${data.humidity}%`;

    weatherCard.setAttribute(
        "aria-label",
        `Current sample weather for ${data.city}`
    );
}


// ==========================================
// 7. RENDER SEVEN-DAY FORECAST
// ==========================================

function renderForecast(days) {
    const forecastHTML = days.map((day) => {
        const date = new Date(`${day.date}T12:00:00`);

        const dayName = date.toLocaleDateString("en-IN", {
            weekday: "long"
        });

        const emoji = getWeatherEmoji(day.condition);

        return `
            <article class="forecast-card">
                <h3>${dayName}</h3>

                <span
                    class="forecast-icon"
                    role="img"
                    aria-label="${day.condition}"
                >
                    ${emoji}
                </span>

                <p class="forecast-condition">
                    ${day.condition}
                </p>

                <p class="forecast-temperatures">
                    <strong>${formatTemperature(day.maxC)}</strong>
                    <span>${formatTemperature(day.minC)}</span>
                </p>
            </article>
        `;
    }).join("");

    forecastList.innerHTML = forecastHTML;
}


// ==========================================
// 8. CREATE CELSIUS / FAHRENHEIT BUTTON
// ==========================================

const unitToggle = document.createElement("button");

unitToggle.type = "button";
unitToggle.className = "unit-toggle";
unitToggle.textContent = "Switch to °F";
unitToggle.setAttribute("aria-label", "Switch temperature to Fahrenheit");

currentWeatherHeading.appendChild(unitToggle);


// ==========================================
// 9. HANDLE TEMPERATURE TOGGLE
// ==========================================

unitToggle.addEventListener("click", () => {
    unit = unit === "C" ? "F" : "C";

    unitToggle.textContent =
        unit === "C" ? "Switch to °F" : "Switch to °C";

    unitToggle.setAttribute(
        "aria-label",
        unit === "C"
            ? "Switch temperature to Fahrenheit"
            : "Switch temperature to Celsius"
    );

    unitToggle.setAttribute("aria-pressed", unit === "F");

    renderCurrent({
        ...sampleWeather.current,
        city: displayedCity
    });

    renderForecast(sampleWeather.daily);
});


// ==========================================
// 10. HANDLE CITY SEARCH
// ==========================================

// Use our own validation message for empty input.
searchForm.noValidate = true;

cityInput.addEventListener("input", () => {
    cityInput.setCustomValidity("");
    searchMessage.textContent = "";
});

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const cityName = cityInput.value.trim();

    cityInput.value = cityName;

    if (!cityName) {
        cityInput.setCustomValidity(
            "Please enter your city name."
        );

        searchMessage.textContent =
            "Please enter a city name before searching.";

        cityInput.reportValidity();
        return;
    }

    cityInput.setCustomValidity("");

    displayedCity = cityName;

    renderCurrent({
        ...sampleWeather.current,
        city: displayedCity
    });

    searchMessage.textContent =
        `Showing illustrative sample weather values for ${cityName}. ` +
        "Live weather search is not connected yet.";
});


// ==========================================
// 11. INITIAL DASHBOARD RENDER
// ==========================================

renderCurrent(sampleWeather.current);
renderForecast(sampleWeather.daily);

console.log("WeatherNow dashboard loaded successfully!");
