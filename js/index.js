function search(a) {
    var daysRequest = new XMLHttpRequest()

    daysRequest.open("GET", `https://api.weatherapi.com/v1/forecast.json?key=133331d7ad314aa2af0200857251111&q=${a}&days=3`)

    daysRequest.send()

    daysRequest.addEventListener('readystatechange', function () {
        if (daysRequest.readyState == 4) {
            var temp = JSON.parse(daysRequest.responseText);
            diplayDate(temp)
            console.log(temp);
            console.log(temp.forecast.forecastday[1].day.maxtemp_c);// days
        }
    })
}

// ~ ==========================================================================================================

function diplayDate(weather) {
    var date = `
            <div class="col-md-4">
                <div class="card text-light">
                    <div class="card-header d-flex justify-content-between align-items-center">
                        <div>${weather.forecast.forecastday[0].date}</div>
                    </div>
                    <div class="card-body">
                        <h5 class="card-title text-secondary fs-2">${weather.location.name}</h5>
                        <div class="card-text">
                            <div class="temp-current">${weather.current.temp_c}°C</div>
                            <div><img src="https:${weather.current.condition.icon}" alt="${weather.current.condition.text}"></div>
                            <div class="text-info mb-5">${weather.current.condition.text}</div>
                            <span class="px-1"><img src="./images/icon-umberella@2x.png" width=25px alt="umberella"> 20% </span>
                            <span class="px-1"><img src="./images/icon-wind@2x.png" width=25px alt="wind"> 18km/h </span>
                            <span class="px-1"><img src="./images/icon-compass@2x.png" width=25px alt="compass"> East </span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card card-middle text-light">
                    <div class="card-header d-flex justify-content-center align-items-center">
                        ${weather.forecast.forecastday[1].date}
                    </div>
                    <div class="card-body">
                        <div class="card-text d-flex justify-content-center align-items-center flex-column">
                            <div> <img src="https:${weather.forecast.forecastday[1].day.condition.icon}"></div>
                            <div class="fs-4 fw-bold">${weather.forecast.forecastday[1].day.maxtemp_c}°C</div>
                            <div class="text-secondary">${weather.forecast.forecastday[1].day.mintemp_c}°C</div>
                            <div class="text-info">${weather.forecast.forecastday[1].day.condition.text}</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card text-light">
                    <div class="card-header d-flex justify-content-center align-items-center">
                        ${weather.forecast.forecastday[2].date}
                    </div>
                    <div class="card-body">
                        <div class="card-text d-flex justify-content-center align-items-center flex-column">
                            <div> <img src="https:${weather.forecast.forecastday[2].day.condition.icon}"></div>
                            <div class="fs-4 fw-bold">${weather.forecast.forecastday[2].day.maxtemp_c}°C</div>
                            <div class="text-secondary">${weather.forecast.forecastday[2].day.mintemp_c}°C</div>
                            <div class="text-info">${weather.forecast.forecastday[2].day.condition.text}</div>
                        </div>
                    </div>
                </div>
            </div>
            `
    document.querySelector(".row").innerHTML = date;
}

var myInput = document.getElementById("myInput");
myInput.addEventListener("keyup", function (e) {
    search(e.target.value)
})

search("cairo")