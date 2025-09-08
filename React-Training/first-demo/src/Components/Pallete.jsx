import { useState } from "react"

export const Pallete=() => {
 const [red,setRed]=useState(0) ;
 const [green,setGreen]=useState(0);  
 const [blue,setblue]=useState(0);  

 function fnOnChangingRed(e) {
    setRed(e.target.value);
 }
 function fnOnChangingGreen(e){
    setGreen(e.target.value);
 }
 function fnOnChangingBlue(e){
    setblue(e.target.value);
 }

 return (
    <div style={{
        backgroundColor:`rgb(${red},${green},${blue})`,
        height:"10vh",
        padding:"20px",
        color:red+green+blue<200?"white":"orange",
    }} >
        <h2> RGB Color Mixer</h2>
        Red:<input type="range" min="0" max="255" onChange={fnOnChangingRed} />
        <br/>
        Green:<input type="range" min="0" max="255" onChange={fnOnChangingGreen} />
        Blue:
        <input type="range" min="0" max="255" onChange={fnOnChangingBlue} />
        <br/>
        {`rgb(${red}, ${green}, ${blue})`}
    </div>
 );
}