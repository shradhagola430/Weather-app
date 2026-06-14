async function getWeather(){

    const city = document.getElementById("city").value;
    const weatherData = document.getElementById("weatherData");

    const apiKey = "860eb69569b96084b0e8ef606677dfdd";

    if(city === ""){
        weatherData.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    try{

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if(data.cod != 200){
            weatherData.innerHTML = "<p>City not found.</p>";
            return;
        }

        weatherData.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png">

            <h1>${Math.round(data.main.temp)}°C</h1>

            <p><strong>${data.weather[0].main}</strong></p>

            <p>💧 Humidity: ${data.main.humidity}%</p>

            <p>🌬 Wind: ${data.wind.speed} m/s</p>

            <p>🌡 Feels Like: ${data.main.feels_like}°C</p>
        `;

    }catch(error){
        weatherData.innerHTML =
        "<p>unable to fetch weather data.</p>";
    }
}