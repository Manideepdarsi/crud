import { useState } from "react"

const SearchWeather=()=>{
    let[weather,setWeather]=useState({})
    let[change,setChange]=useState("")
    let api={
        key:"f953a40e8bd6cd9b8610525c51d3b1d9",
        url:"https://api.openweathermap.org/data/2.5/weather",
    };
    function getWeather(){
        fetch(`${api.url}?q=${change}&appid=${api.key}`).then(res=>res.json()).then(data=>console.log(data)
        )
    }
    return<>
    <div>
        <input type="text" placeholder="Search weather" onChange={e=>{
            setChange(e.target.value)
        }} />
        <button onClick={getWeather}>Search weather</button>
    </div>
    </>
}

export default SearchWeather