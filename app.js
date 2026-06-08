async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const result = document.getElementById("weatherResult");

    if (!city) {
        result.innerHTML = "<p class='error'>Please enter a city name.</p>";
        return;
    }

    try {
        // Free Weather API
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found");
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );

        const weatherData = await weatherResponse.json();

        result.innerHTML = `
            <h2>${name}, ${country}</h2>
            <p><strong>Temperature:</strong> ${weatherData.current_weather.temperature}°C</p>
            <p><strong>Wind Speed:</strong> ${weatherData.current_weather.windspeed} km/h</p>
            <p><strong>Weather Code:</strong> ${weatherData.current_weather.weathercode}</p>
            <p><strong>Time:</strong> ${weatherData.current_weather.time}</p>
        `;
    } catch (error) {
        result.innerHTML = `<p class="error">${error.message}</p>`;
    }
}