//const apiKey = "af7691446b2b2e35ef8185cc78de6609";

const API_KEY = 'af7691446b2b2e35ef8185cc78de6609'; // Apna OpenWeatherMap API key yahan dalein

const searchInput = document.getElementById('citySearch');
const body = document.body;

// Fetch Weather Logic
async function fetchWeather(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${af7691446b2b2e35ef8185cc78de6609}`);
        const data = await response.json();
        
        if (data.cod === 200) {
            updateUI(data);
        } else {
            alert("City not found!");
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

function updateUI(data) {
    const temp = Math.round(data.main.temp);
    
    // UI Update
    document.getElementById('cityName').textContent = data.name;
    document.getElementById('mainTemp').textContent = `${temp}°`;
    document.getElementById('realFeel').textContent = `${Math.round(data.main.feels_like)}°`;
    document.getElementById('windSpeed').textContent = `${data.wind.speed} km/h`;
    document.getElementById('rainProb').textContent = data.clouds.all + "%";

    // --- DYNAMIC BACKGROUND COLOR BASED ON TEMP ---
    body.classList.remove('theme-cold', 'theme-warm', 'theme-hot');

    if (temp <= 15) {
        body.classList.add('theme-cold'); // Thanda (Blue)
    } else if (temp > 15 && temp <= 30) {
        body.classList.add('theme-warm'); // Normal (Grey/Dark Blue)
    } else {
        body.classList.add('theme-hot'); // Garam (Orange/Reddish)
    }
}

// Enter Key Support
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fetchWeather(searchInput.value);
        searchInput.value = '';
    }
});

// Default Load
window.onload = () => fetchWeather('Madrid');

