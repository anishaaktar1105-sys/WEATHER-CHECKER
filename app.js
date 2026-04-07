async function getWeather() {
    const location = document.querySelector("#locationInput").value.trim();
    const resDiv = document.querySelector("#result");
    const errDiv = document.querySelector("#error");
    resDiv.innerHTML = "";
    errDiv.innerHTML = "";

    if (!location) {
        errDiv.textContent = "Please enter a location!";
        return;
    }

            const url = `https://api.weatherapi.com/v1/current.json?key=1253ccf2a6954669a5d131635250107&q=${encodeURIComponent(location)}&aqi=yes`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("City not found!")
        const data = await response.json();
        const city = data.location.name;
        const country = data.location.country;
        const tempC = data.current.temp_c;
        const condition = data.current.condition.text;

        resDiv.innerHTML = `
          <p>${city}, ${country}</p>
          <div class="temp">${tempC}°C</div>
          <p>${condition}</p>
        `;
    }
    catch (error) {
        errDiv.textContent = "Sorry, couldn't fetch weather. Try another city.";



    }


};