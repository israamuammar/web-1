let recentCities = JSON.parse(localStorage.getItem("cities")) || [];

function getDesc(code) {
    if (code === 0) return "سماء صافية";
    if (code <= 3) return "غائم جزئياً";
    if (code <= 48) return "ضباب";
    if (code <= 67) return "أمطار";
    return "طقس متقلب";
}

async function searchWeather(cityFromList) {
    let input = document.getElementById("cityInput");
    let city = cityFromList ? cityFromList : input.value.trim();
    if (city === "") return;

    let msg = document.getElementById("message");
    let box = document.getElementById("weatherBox");
    msg.textContent = "جاري البحث...";
    box.style.display = "none";

    try {
        let geoRes = await fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1&language=ar");
        let geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            msg.textContent = "لم يتم العثور على المدينة";
            return;
        }

        let place = geoData.results[0];
        let weatherRes = await fetch("https://api.open-meteo.com/v1/forecast?latitude=" + place.latitude + "&longitude=" + place.longitude + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code");
        let weatherData = await weatherRes.json();
        let w = weatherData.current;

        document.getElementById("cityName").textContent = place.name;
        document.getElementById("tempValue").textContent = Math.round(w.temperature_2m);
        document.getElementById("weatherDesc").textContent = getDesc(w.weather_code);
        document.getElementById("humidity").textContent = w.relative_humidity_2m + "%";
        document.getElementById("wind").textContent = w.wind_speed_10m + " كم/س";

        msg.textContent = "";
        box.style.display = "block";

        saveCity(place.name);
    } catch {
        msg.textContent = "حدث خطأ في الاتصال";
    }
}

function saveCity(name) {
    if (!recentCities.includes(name)) {
        recentCities.unshift(name);
        if (recentCities.length > 5) {
            recentCities.pop();
        }
        localStorage.setItem("cities", JSON.stringify(recentCities));
        showRecent();
    }
}

function showRecent() {
    let list = document.getElementById("recentList");
    list.innerHTML = "";
    for (let i = 0; i < recentCities.length; i++) {
        let btn = document.createElement("button");
        btn.className = "recent-btn";
        btn.textContent = recentCities[i];
        btn.onclick = function () {
            document.getElementById("cityInput").value = recentCities[i];
            searchWeather(recentCities[i]);
        };
        list.appendChild(btn);
    }
}

document.getElementById("cityInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        searchWeather();
    }
});

showRecent();
