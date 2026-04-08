const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');
const weather_img = document.querySelector('.weather-img');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');
const location_not_found = document.querySelector('.location-not-found');
const weather_body = document.querySelector('.weather-body');

async function checkWeather(city){
    const api_key = "4cd0eee81294c867b4bc4cfc64e998c5";
    // units=metric जोड़ने से तापमान सीधे Celsius में आता है
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api_key}`;

    try {
        const response = await fetch(url);
        const weather_data = await response.json();

        if(weather_data.cod === "404"){
            location_not_found.style.display = "flex";
            weather_body.style.display = "none";
            return;
        }

        location_not_found.style.display = "none";
        weather_body.style.display = "flex";
        
        // अब तापमान सीधे Celsius में है
        temperature.innerHTML = `${Math.round(weather_data.main.temp)}°C`;
        description.innerHTML = `${weather_data.weather[0].description}`;
        humidity.innerHTML = `${weather_data.main.humidity}%`;
        wind_speed.innerHTML = `${weather_data.wind.speed}Km/H`;

        // इमेज के लिए ऑनलाइन URL का उपयोग करें ताकि APK में इमेज लोड हो सके
        const condition = weather_data.weather[0].main;
        
        // डिफ़ॉल्ट रूप से OpenWeatherMap की इमेज का उपयोग करें (सबसे सुरक्षित तरीका)
        weather_img.src = `https://openweathermap.org{weather_data.weather[0].icon}@4x.png`;

        /* अगर आप अपनी खुद की इमेज इस्तेमाल करना चाहते हैं तो यहाँ पूरा URL दें:
        switch(condition){
            case 'Clouds': weather_img.src = "https://your-site.com"; break;
            case 'Clear': weather_img.src = "https://your-site.com"; break;
            // ... अन्य केस
        } 
        */

    } catch (error) {
        alert("इंटरनेट चेक करें या सही शहर का नाम डालें।");
    }
}

searchBtn.addEventListener('click', ()=>{
    if(inputBox.value.trim() !== "") {
        checkWeather(inputBox.value);
    } else {
        alert("शहर का नाम लिखें");
    }
});
