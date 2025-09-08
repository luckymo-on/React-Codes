import { useEffect, useState } from "react";

function Typetest(){
    const[input,setInput]=useState("");
    const[timer,setTimer]=useState(30);
    const[started,setStarted]=useState(false);

    const handleChange=(e)=>{
        if(started===false){
            setStarted(true);   
        }
        setInput(e.target.value);
    }    

    useEffect(
        ()=>{
            let interval;
            if(started&&timer>0){
                interval= setInterval(() => {
                    setTimer(prev=>prev-1)
                }, 1000);
            }
            return ()=>clearInterval(interval);
        }
    ,[started,timer]);

        const countWords=(e)=>{
            return e.trim().split(/\s+/).filter(word => word !== "").length;
        }
        const wpm = countWords(input);

return(
<div>
    <h2>Typing Test</h2><br/>
    <strong>Type this : </strong>
    <p>React lets you build user interfaces from isolated pieces called components and it is sooo bad.</p>
<textarea placeholder="enter text" onChange={handleChange} disabled={timer===0}></textarea>
<br/>
<p>Time left : {timer}</p>
{timer===0 &&<p>words per minute:{wpm}</p>}
</div>
);
}
export default Typetest;