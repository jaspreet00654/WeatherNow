"use strict";

const searchForm = document.querySelector(".search-form");
const cityInput = document.querySelector("#city-search");
const searchMessage = document.querySelector("#search-message");

cityInput.addEventListener("input", () => {
    cityInput.setCustomValidity("");
});

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const cityName = cityInput.value.trim();
    cityInput.value = cityName;

    if (!cityName) {
        cityInput.setCustomValidity("Please enter your city name.");
        cityInput.reportValidity();
        return;
    }

    cityInput.setCustomValidity("");
    searchMessage.textContent =
        `Live city search for ${cityName} is coming in a future update. ` +
        "The dashboard currently shows sample weather for Ludhiana.";

    // In a future week, render API results into the current-weather card here.
});