type WeatherProps = {
  temperature: number;
  weather: string;
  location: string;
  humidity?: number;
  windSpeed?: number;
};

export const Weather = ({ temperature, weather, location, humidity, windSpeed }: WeatherProps) => {
  const getWeatherIcon = (condition: string) => {
    const lower = condition.toLowerCase();
    if (lower.includes('sunny') || lower.includes('clear')) return '☀️';
    if (lower.includes('cloudy')) return '☁️';
    if (lower.includes('rainy') || lower.includes('rain')) return '🌧️';
    return '🌤️';
  };

  return (
    <div className="weather-card">
      <div className="weather-header">
        <span className="weather-icon">{getWeatherIcon(weather)}</span>
        <div>
          <h3>{location}</h3>
          <p className="weather-condition">{weather}</p>
        </div>
      </div>
      <div className="weather-main">
        <div className="temperature">{temperature}°F</div>
      </div>
      {(humidity !== undefined || windSpeed !== undefined) && (
        <div className="weather-details">
          {humidity !== undefined && (
            <div className="weather-detail-item">
              <span className="detail-label">Humidity</span>
              <span className="detail-value">{humidity}%</span>
            </div>
          )}
          {windSpeed !== undefined && (
            <div className="weather-detail-item">
              <span className="detail-label">Wind Speed</span>
              <span className="detail-value">{windSpeed} mph</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

