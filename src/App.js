import React, { useState } from 'react';

const App = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_KEY = "816b91ca7679965494beac6e4816c5e5"; 

  const fetchWeather = async () => {
    if (city.trim() === '') {
      setError('Please enter a city name');
      setWeather(null);
      return;
    }

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      setWeather({
        name: data.name,
        temp: data.main.temp,
        condition: data.weather[0].description,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #dcfce7, #bbf7d0, #f0fdf4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          width: "350px",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 8px 20px rgba(14, 133, 54, 0.1)",
          textAlign: "center",
        }}
      >

        <h1
          style={{
            color: "#15803d",
            marginBottom: "20px",
            fontSize: "32px",
          }}
        >
          ☀ Weather App
        </h1>

        <input
          type="text"
          placeholder="Search a City..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: "2px solid #86efac",
            outline: "none",
            fontSize: "15px",
            marginBottom: "15px",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={fetchWeather}
          style={{
            width: "100%",
            padding: "12px",
            border: "none",
            borderRadius: "10px",
            backgroundColor: "#16a34a",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Weather Check
        </button>

        {loading && (
          <p
            style={{
              marginTop: "20px",
              color: "#16a34a",
              fontWeight: "bold",
            }}
          >
            Loading...
          </p>
        )}

        {error && (
          <p
            style={{
              marginTop: "20px",
              color: "red",
              fontWeight: "bold",
            }}
          >
            {error}
          </p>
        )}

        {weather && (
          <div
            style={{
              marginTop: "25px",
              backgroundColor: "#f0fdf4",
              padding: "20px",
              borderRadius: "15px",
              border: "2px solid #bbf7d0",
            }}
          >
            <h2
              style={{
                color: "#15803d",
                marginBottom: "15px",
              }}
            >
              ⌯✈︎ {weather.city}
            </h2>

            <p
              style={{
                fontSize: "20px",
                marginBottom: "10px",
              }}
            >
              🌡 {weather.temp}°C
            </p>

            <p
              style={{
                fontSize: "18px",
                color: "#166534",
              }}
            >
              ☁ {weather.condition}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;