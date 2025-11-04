
document.querySelector(".btn").addEventListener("click", function () {
var location = document.getElementById("search").value.trim();



var myRequest= new XMLHttpRequest();
myRequest.open('GET',`https://api.weatherapi.com/v1/search.json?key=8c3c6a390d9e4d0d853215716250311&q=${location}`)
myRequest.send()

myRequest.addEventListener('readystatechange',function(){
  if(myRequest.readyState==4){
    console.log(JSON.parse(myRequest.response))
    var response =JSON.parse(myRequest.response)
    DisplayAll(response);

  }
  
})


function DisplayAll(WeatherData){
  var WeatherHtml="";
  for (var i = 0; i < WeatherData.length; i++){
    WeatherHtml +=`<div class="col-lg-4">
            <div class="inner card">
            <div class="card-header d-flex justify-content-between">
            <p>City</p>
            <p>${WeatherData[i].region ||"UnDefind"}</p>
              </div>
              <div class="body ps-3">
                <p class="h1">${WeatherData[i].name}</p>
                <p class="display-3 fw-bold">${WeatherData[i].lat}</p>
                <i class="fa-solid fa-cloud-moon fs-1 text-primary mt-2"></i>
                <p class="text-info">Partly cloudy</p>
                <ul class="list-unstyled d-flex gap-3">
                  <li><i class="fa-solid fa-umbrella"></i> 20%</li>
                  <li><i class="fa-solid fa-wind"></i> 18km/h</li>
                  <li><i class="fa-solid fa-compass"></i> ${WeatherData[i].country}</li>
                </ul>
              </div>
              <div></div>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="inner card">
              <div class="text-center card-header">
                <p>Monday</p>
              </div>
              <div class="card-body text-center">
                <i class="fa-solid fa-cloud-showers-heavy mt-3 text-light pt-2 fs-1"></i>
                <p class="pt-2 h1 mt-3">${WeatherData[i].lon}</p>
                <p class="h2 pt-1">22.8o</p>
                <p class="text-info pt-2">Patchy rain nearby</p>
              </div>
            </div>
          </div>
         
          `
  }
  document.querySelector(".rowHtml").innerHTML= WeatherHtml;
}

});





