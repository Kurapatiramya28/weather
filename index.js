function showWeather(){
    let input=document.getElementById("city");
    getWeather(input.value)
}
async function getWeather(city){
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '91f229fac2mshded3904032c9575p1c56e9jsnecb53a98cec4',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
	displayData(result.main.temp);
} catch (error) {
	console.log(error.message);
}
}
function displayData(data){
    let container=document.getElementById("main")
    container.innerHTML=`
	  <div class="weather-card">
            <h3>${data}°C</h3>
            <p>Live Weather</p>
        </div>
    `;
}


    