let url ="";

//access all button
let input = document.getElementById("input");
let button = document.getElementById('btn');
let tempreture = document.getElementById('temp');
let cityname = document.getElementById('cityname');
let pic = document.getElementById("picture");
let humidity = document.querySelector('.hum-api');
let FeelLike = document.querySelector('.feel-api');

button.addEventListener("click", async ()=>{
   const call= await getData(input.value);
   tempreture.innerText = call.current.temp_c;
   cityname.innerText = call.location.name;
   humidity.innerText = call.current.humidity;
   FeelLike.innerHTML = call.current.feelslike_c;


if(call.current.temp_c<20){
    pic.src ="image/rainy.png";
   
}else if(call.current.temp_c >20 && call.current.temp_c <33){
    pic.src ="image/cloudy.jpg";
    
}else if(call.current.temp_c > 33){
     pic.src ="image/sunny.png"; 
}

   console.log(call);

});


async function getData(city){
    try{
        const res = await fetch(`http://api.weatherapi.com/v1/current.json?key=385bc505578142f8bc6180328250206&q=${city}&aqi=yes`);
        let result = await res.json();
        return  result;
    }catch(err){
       return err;
    }
}

