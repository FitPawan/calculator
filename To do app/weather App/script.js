async function getWeather() {
  let city = document.getElementById("city").value;
  let apiKey = "YOUR_API_KEY";

  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    let response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found!");
    }

    let data = await response.json();

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temp").innerText =
      "Temperature: " + data.main.temp + "°C";
    document.getElementById("humidity").innerText =
      "Humidity: " + data.main.humidity + "%";
    document.getElementById("wind").innerText =
      "Wind Speed: " + (data.wind.speed * 3.6).toFixed(2) + " km/h";
  } catch (error) {
    alert("Error: " + error.message);
  }
}
