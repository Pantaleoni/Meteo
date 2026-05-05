import React, { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const API_KEY = '04f9cad3f8f0729667a482ee53908901';

  const getMeteo = async (citta) => {
    try {
      setError('');
      const resp = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${citta}&units=metric&lang=it&appid=${API_KEY}`
      );
      setWeather(resp.data);
    } catch (err) {
      setWeather(null);
      setError('Città non trovata. Riprova.');
    }
  };

  // Funzione di supporto per convertire i gradi del vento in punti cardinali
  const getDirezioneVento = (gradi) => {
    if (gradi === undefined) return '';
    const direzioni = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
    const indice = Math.round(((gradi %= 360) < 0 ? gradi + 360 : gradi) / 45) % 8;
    return direzioni[indice];
  };

  return (
    <div className="app-wrapper">
      <div className="weather-container">
        <header>
          <h1 className="logo">Meteo App</h1>
          <SearchBar onSearch={getMeteo} />
        </header>

        {error && <p className="error-msg">{error}</p>}

        {weather ? (
          <main className="weather-info fade-in">
            <div className="header-info">
              <h2>{weather.name}</h2>
              <p className="coords" style={{ fontSize: '0.9rem', color: '#ccc' }}>
                Lat: {weather.coord.lat} | Lon: {weather.coord.lon}
              </p>
              <p className="timestamp">
                {new Date(weather.dt * 1000).toLocaleString('it-IT', { 
                  weekday: 'long', 
                  day: 'numeric', 
                  month: 'long',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>

            <div className="temp-section">
              <img 
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`} 
                alt="icona meteo" 
              />
              <span className="temp-main">{Math.round(weather.main.temp)}°C</span>
            </div>

            <p className="description" style={{ textTransform: 'capitalize', fontWeight: 'bold' }}>
              {weather.weather[0].description}
            </p>

            <p className="feels-like" style={{ marginBottom: '20px' }}>
              Percepita: {Math.round(weather.main.feels_like)}°C
            </p>

            <div className="extra-stats">
              <div className="stat">
                <span className="stat-label">Umidità</span>
                <span className="stat-value">{weather.main.humidity}%</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <span className="stat-label">Vento</span>
                <span className="stat-value">
                  {Math.round(weather.wind.speed * 3.6)} km/h {getDirezioneVento(weather.wind.deg)}
                </span>
              </div>
            </div>
          </main>
        ) : (
          <div className="welcome-screen">
            <p>Inserisci una città per iniziare</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;