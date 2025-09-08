/* WeatherNow - Front-end logic */
(function () {
  const form = document.getElementById('search-form');
  const cityInput = document.getElementById('city-input');
  const locateBtn = document.getElementById('locate-btn');
  const errorEl = document.getElementById('error-message');
  const card = document.getElementById('weather-card');

  const cityNameEl = document.getElementById('city-name');
  const countryEl = document.getElementById('country-code');
  const tempEl = document.getElementById('temp');
  const feelsEl = document.getElementById('feels-like');
  const humidityEl = document.getElementById('humidity');
  const windEl = document.getElementById('wind');
  const condTextEl = document.getElementById('condition-text');
  const iconEl = document.getElementById('condition-icon');

  const API_BASE = 'https://api.openweathermap.org/data/2.5/weather';

  function showError(message) {
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
  }

  function clearError() {
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
  }

  function setThemeByWeather(main) {
    const body = document.body;
    const map = {
      Thunderstorm: 'theme-thunder',
      Drizzle: 'theme-rain',
      Rain: 'theme-rain',
      Snow: 'theme-snow',
      Mist: 'theme-mist',
      Smoke: 'theme-mist',
      Haze: 'theme-mist',
      Dust: 'theme-mist',
      Fog: 'theme-mist',
      Sand: 'theme-mist',
      Ash: 'theme-mist',
      Squall: 'theme-thunder',
      Tornado: 'theme-thunder',
      Clear: 'theme-clear',
      Clouds: 'theme-clouds'
    };
    body.className = map[main] || 'theme-default';
  }

  function toCelsius(k) { return Math.round(k - 273.15); }
  function mpsToKmh(mps) { return Math.round(mps * 3.6); }

  function iconUrl(icon) {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  }

/* WeatherNow - Front-end logic */
(function () {
  const form = document.getElementById('search-form'),
        cityInput = document.getElementById('city-input'),
        locateBtn = document.getElementById('locate-btn'),
        errorEl = document.getElementById('error-message'),
        card = document.getElementById('weather-card'),
        cityNameEl = document.getElementById('city-name'),
        countryEl = document.getElementById('country-code'),
        tempEl = document.getElementById('temp'),
        feelsEl = document.getElementById('feels-like'),
        humidityEl = document.getElementById('humidity'),
        windEl = document.getElementById('wind'),
        condTextEl = document.getElementById('condition-text'),
        iconEl = document.getElementById('condition-icon'),
        API_BASE = 'https://api.openweathermap.org/data/2.5/weather';

  const showError = msg => { errorEl.textContent = msg; errorEl.classList.remove('hidden'); },
        clearError = () => { errorEl.textContent = ''; errorEl.classList.add('hidden'); },
        toCelsius = k => Math.round(k - 273.15),
        mpsToKmh = m => Math.round(m * 3.6),
        iconUrl = i => `https://openweathermap.org/img/wn/${i}@2x.png`,
        setTheme = main => {
          document.body.className = ({
            Thunderstorm:'theme-thunder', Drizzle:'theme-rain', Rain:'theme-rain',
            Snow:'theme-snow', Mist:'theme-mist', Smoke:'theme-mist', Haze:'theme-mist',
            Dust:'theme-mist', Fog:'theme-mist', Sand:'theme-mist', Ash:'theme-mist',
            Squall:'theme-thunder', Tornado:'theme-thunder', Clear:'theme-clear',
            Clouds:'theme-clouds'
          })[main] || 'theme-default';
        };

  async function fetchWeather(params) {
    const key = window.WEATHER_CONFIG?.OPENWEATHER_API_KEY;
    if (!key) throw new Error('Missing OpenWeatherMap API key.');
    const url = new URL(API_BASE);
    Object.entries(params).forEach(([k,v])=>url.searchParams.set(k,v));
    url.searchParams.set('appid', key);
    const r = await fetch(url);
    if (!r.ok) throw new Error((await r.json()).message || r.status);
    return r.json();
  }

  function renderWeather(d) {
    cityNameEl.textContent = d.name;
    countryEl.textContent = d.sys?.country || '';
    tempEl.textContent = toCelsius(d.main?.temp||0);
    feelsEl.textContent = toCelsius(d.main?.feels_like||0);
    humidityEl.textContent = d.main?.humidity ?? 0;
    windEl.textContent = mpsToKmh(d.wind?.speed||0);
    condTextEl.textContent = d.weather?.[0]?.description || '';
    iconEl.src = iconUrl(d.weather?.[0]?.icon || '01d');
    iconEl.alt = d.weather?.[0]?.description || 'Weather icon';
    setTheme(d.weather?.[0]?.main || '');
    card.classList.remove('hidden');
  }

  const validateCity = c => !c.trim() ? 'Please enter a city name.'
        : !/^[a-zA-Z\s\-'.]{2,}$/.test(c) ? 'Invalid city name.' : '';

  form.addEventListener('submit', async e => {
    e.preventDefault(); clearError();
    const city = cityInput.value.trim(), err = validateCity(city);
    if (err) return showError(err);
    try { renderWeather(await fetchWeather({ q: city })); }
    catch { showError('City not found or API error.'); }
  });

  locateBtn.addEventListener('click', () => {
    clearError();
    if (!navigator.geolocation) return showError('Geolocation not supported.');
    navigator.geolocation.getCurrentPosition(async pos => {
      try { renderWeather(await fetchWeather({ lat: pos.coords.latitude, lon: pos.coords.longitude })); }
      catch { showError('Unable to fetch location weather.'); }
    }, ()=> showError('Location permission denied.'), { timeout: 10000 });
  });
})();
})();