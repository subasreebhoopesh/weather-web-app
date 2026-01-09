const apiKey = "fecab69eec17a0da661bda0993347d33";

function getWeather() {
  let city = document.getElementById("city").value.trim();
  const result = document.getElementById("result");

  if (city === "") {
    city = "Chennai";
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      if (data.cod !== 200) {
        result.innerHTML = "❌ City not found";
        return;
      }

      result.innerHTML = `
        <h3>${data.name}</h3>
        <p>🌡 ${data.main.temp} °C</p>
        <p>☁ ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>💨 Wind: ${data.wind.speed} m/s</p>
      `;
    })
    .catch(() => {
      result.innerHTML = "⚠ Error fetching data";
    });
}
