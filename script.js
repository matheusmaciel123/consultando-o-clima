const apiKey = 'f789ee19f9684dd0bcd163820251508'; 

const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherResult = document.getElementById('weather-result');
const errorMessage = document.getElementById('error-message');


const cityName = document.getElementById('city-name');
const localTime = document.getElementById('local-time');
const weatherIcon = document.getElementById('weather-icon');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const feelsLike = document.getElementById('feels-like');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const pressure = document.getElementById('pressure');
const visibility = document.getElementById('visibility');
const uvIndex = document.getElementById('uv-index');


async function getWeather(city) {
    try {
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&lang=pt`);
        
        if (!response.ok) {
            throw new Error('Cidade não encontrada');
        }

        const data = await response.json();
        updateUI(data);
    } catch (error) {
        showError();
    }
}


function updateUI(data) {
    
    weatherResult.classList.remove('hidden');
    errorMessage.classList.add('hidden');

    cityName.textContent = `${data.location.name}, ${data.location.region}`;
    const [datePart, timePart] = data.location.localtime.split(' ');
const [year, month, day] = datePart.split('-');
const formattedDate = new Date(`${year}-${month}-${day}T${timePart}`);

const formattedDateTime = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
}).format(formattedDate);

localTime.textContent = `Hora local: ${formattedDateTime}`;

    weatherIcon.src = `https:${data.current.condition.icon}`;
    weatherIcon.alt = data.current.condition.text;
    temperature.textContent = `${data.current.temp_c}°C`;
    condition.textContent = data.current.condition.text;

    feelsLike.textContent = `${data.current.feelslike_c}°C`;
    humidity.textContent = `${data.current.humidity}%`;
    windSpeed.textContent = `${data.current.wind_kph} km/h`;
    pressure.textContent = `${data.current.pressure_mb} hPa`;
    visibility.textContent = `${data.current.vis_km} km`;
    uvIndex.textContent = data.current.uv;
}


function showError() {
    weatherResult.classList.add('hidden');
    errorMessage.classList.remove('hidden');
}


searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    }
});


cityInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});
