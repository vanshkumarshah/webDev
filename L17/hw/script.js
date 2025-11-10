async function getWeather() {
  const city = document.getElementById("city").value;
  const apiKey = "68eb9a82e650df54c98feebbf88e20d7";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    document.getElementById("weather-res").innerHTML = `<p>${error.message}</p>`;
  }
}

function displayWeather(data) {
  const { name, main, weather } = data;
  const html = `
    <h2>${name}</h2>
    <p><strong>Temperature:</strong> ${main.temp}°C</p>
    <p><strong>Condition:</strong> ${weather[0].description}</p>
  `;
  document.getElementById("weather-res").innerHTML = html;
}
