async function getWeather() {
  const city = document.getElementById("city").value;
  const result = document.getElementById("result");

  if (!city) {
    result.innerHTML = "Please enter a city name.";
    return;
  }

  const apiKey = "https://api.open-meteo.com/v1/forecast?latitude=17.3850&longitude=78.4867&current_weather=true";
  
  result.innerHTML = "Loading...";

  try {
    // Example uses Hyderabad coordinates; you can modify dynamically
    const res = await fetch(apiKey);
    const data = await res.json();

    result.innerHTML = `
      <h3>${city}</h3>
      <p>Temperature: ${data.current_weather.temperature}°C</p>
      <p>Wind Speed: ${data.current_weather.windspeed} km/h</p>
    `;
  } catch (err) {
    result.innerHTML = "Error fetching data.";
  }
}
