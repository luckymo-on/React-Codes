import { useEffect, useState } from "react";

function Counter(){

const [value,setValue]=useState();
const [count,setCount]=useState();
const [isRun,SetisRun]=useState(false);


const handleClick=(e)=>{
            
                setValue(Number(e.target.value));
                setCount(Number(e.target.value));
        }
const increase = ()=>{
    setCount(prev=>prev+1)
}

const handleReset=()=>{
            setCount(Number(value));
        }

const auto=()=>{
SetisRun(true);
}

useEffect(()=>{
    let interval;
    if(isRun){
    interval= (setInterval(() => {
        setCount(prev=>prev+1)
    }, 500));
}
return () => clearInterval(interval); // cleanup
}, [isRun]);

const stop=()=>{
    SetisRun(false);
}

        
return(
        <div>
            <h2>Timer</h2>
            <input type="number" onChange={handleClick}/> 
            <button onClick={increase}>Increase</button>
            <button type="reset" onClick={handleReset}>Reset</button>
            <button onClick={auto}>Auto</button>
            <button onClick={stop}>Stop</button>
            <p>{count}</p>
            
        </div>
)

}
export default Counter;