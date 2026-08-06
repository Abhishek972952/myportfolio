import { useEffect,useState } from "react";
// import App from "./App.jsx";


const Clock=()=>{
const[time,setTime]=useState(0);


useEffect(()=>{
    setInterval(()=>{
        setTime(new Date().toLocaleTimeString())
    },1000)
},[])

    return(
        <div>
            <h1 style={{color:'green',display:'flex',justifyContent:'center',alignItems:"center"}} >
              {time}</h1>
        </div>
    )
}
export default Clock