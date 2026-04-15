document.addEventListener("DOMContentLoaded",()=>{
    let inputContainer = document.querySelector("#cityInput");
    
    let searchBtn = document.querySelector(".searchBtn");
    let city_name = document.querySelector("#cityName");
    let temp = document.querySelector("#temp");
    let feelsLike = document.querySelector("#feelsLike");
    let dayNight = document.querySelector("#dayNight");
    let pressure_card = document.querySelector("#pressure");
    let humidity_card = document.querySelector("#humidity");
    let precip_card = document.querySelector("#precip");
    let wind_card = document.querySelector("#wind");
    let visibility_card = document.querySelector("#visibility");
    let uv_card = document.querySelector("#uv");
    let dew_card = document.querySelector("#dew");
    let imageIcon = document.querySelector("#icon");
    let imageText = document.querySelector("#conditionText");
    let last_updated = document.querySelector("#lastUpdated");
    let current_time = document.querySelector("#current_Time");

    function showWeatherData(data){
        city_name.textContent = `${data.location.name}, ${data.location.country}`;
        temp.textContent = `${data.current.temp_c}°C`;
        feelsLike.textContent = `(Feels like ${data.current.feelslike_c}°C)`;

        pressure_card.textContent = `${data.current.pressure_mb} mb`;
        humidity_card.textContent = `${data.current.humidity}%` ;
        precip_card.textContent = `${data.current.precip_mm} mm` ;
        wind_card.textContent = `${data.current.wind_kph} km/h`;
        visibility_card.textContent = `${data.current.vis_km} km`;
        uv_card.textContent = `${data.current.uv}` ;
        dew_card.textContent = `${data.current.dewpoint_c}°` ;
        imageIcon.src = `${data.current.condition.icon}`;
        imageText.textContent = `${data.current.condition.text}`;

        //Last Updated Time Code-->
        const lastUpdatedTime = `${data.current.last_updated}`;
        const obj = new Date(lastUpdatedTime);
        const time12 = obj.toLocaleTimeString('en-US', { 
                            hour: '2-digit', 
                            minute: '2-digit',
                            hour12: true 
                        });
        last_updated.textContent = `Last Updated : ${time12}`;

        //Current Time Code-->
        const currentLocalTime = `${data.location.localtime}`;
        const obj2 = new Date(currentLocalTime);
        const convertedTime = obj2.toLocaleTimeString('en-US', { 
                            hour: '2-digit', 
                            minute: '2-digit',
                            hour12: true 
                        });
        current_time.textContent = `${convertedTime}`;


        if(data.current.is_Day == 1){
            dayNight.textContent = "Day";
        }
        else{
            dayNight.textContent = "Night";
        }
    }


    async function getWeatherData(City){
        const url = `https://api.weatherapi.com/v1/current.json?q=${City}&key=af54ccd5e1774575a2b94638252711`;
        try{
            
            const response = await fetch(url);
            console.log("Hello");
            const data = await response.json();
            console.log(data);
            showWeatherData(data);
        }
        catch(error){
            console.error(error.message);
            alert(`Weather for ${City} could'nt be fetched`);
        }
        
    }
    getWeatherData("New Delhi");
    searchBtn.addEventListener('click',()=>{
        if(inputContainer.value==''){
            alert('Enter city name');
            return;
        }
        console.log(inputContainer.value);
        getWeatherData(inputContainer.value)
        

    })

})


// {location: {…}, current: {…}}
// current
// : 
// cloud
// : 
// 0
// condition
// : 
// {text: 'Mist', icon: '//cdn.weatherapi.com/weather/64x64/night/143.png', code: 1030}
// dewpoint_c
// : 
// -7.8
// dewpoint_f
// : 
// 18.1
// diff_rad
// : 
// 0
// dni
// : 
// 0
// feelslike_c
// : 
// 10.7
// feelslike_f
// : 
// 51.3
// gti
// : 
// 0
// gust_kph
// : 
// 12.1
// gust_mph
// : 
// 7.5
// heatindex_c
// : 
// 16.2
// heatindex_f
// : 
// 61.2
// humidity
// : 
// 76
// is_day
// : 
// 0
// last_updated
// : 
// "2025-12-05 01:30"
// last_updated_epoch
// : 
// 1764878400
// precip_in
// : 
// 0
// precip_mm
// : 
// 0
// pressure_in
// : 
// 30.12
// pressure_mb
// : 
// 1020
// short_rad
// : 
// 0
// temp_c
// : 
// 11.2
// temp_f
// : 
// 52.2
// uv
// : 
// 0
// vis_km
// : 
// 2.1
// vis_miles
// : 
// 1
// wind_degree
// : 
// 312
// wind_dir
// : 
// "NW"
// wind_kph
// : 
// 6.5
// wind_mph
// : 
// 4
// windchill_c
// : 
// 16.2
// windchill_f
// : 
// 61.2
// [[Prototype]]
// : 
// Object
// location
// : 
// country
// : 
// "India"
// lat
// : 
// 28.6
// localtime
// : 
// "2025-12-05 01:35"
// localtime_epoch
// : 
// 1764878754
// lon
// : 
// 77.2
// name
// : 
// "New Delhi"
// region
// : 
// "Delhi"
// tz_id
// : 
// "Asia/Kolkata"
// [[Prototype]]
// : 
// Object
// [[Prototype]]
// : 
// Object