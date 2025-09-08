import { useState } from "react";

export default function DarkMode(){
    
    const[darkMode,setDarkMode]=useState(false);

    const toggleTheme =() =>{
        setDarkMode(!darkMode);
    }

    const style = {
        height: "100vh",
        background: darkMode ? "linear-gradient(to bottom,rgb(50, 230, 95),rgb(235, 220, 58))":"radial-gradient(circle, #ff7e5f,rgb(186, 114, 235))",
        color: darkMode ? "#f1f1f1" : "#121212",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        transition: "all 0.3s ease-in-out",
      };

    return (
        <div style={style}>
           
            <button className="btn btn-secondary mt-3" onClick={toggleTheme}>
                {darkMode ? "Dark Mode 🌚" : "Light Mode 🌞"}
                </button>
        </div>
    );

}