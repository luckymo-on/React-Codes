import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register(){
    const [user,setUser]=useState();
    const [password,setPassword]=useState();
    const [role,setRole]=useState();

    const navigate=useNavigate();

    const handleSubmit= async (e)=>{
        e.preventDefault();
        const details={username:user,password:password,roles:role}
        try{
        const response = await axios.post("http://localhost:8080/api/register",details);
        alert("user registered "+response.data.username);
        localStorage.setItem("formdata",JSON.stringify (response.data));
        navigate("/profile")
        }
        catch(error){
            alert(error)
        }
    }
return(
<div>
<br/><br/>
<h3>Login form</h3>
    <form>
        <label for="username">Username: </label>
        <input type="text" onChange={(e)=>{setUser(e.target.value)}}/>
        <br/><br/>
        <label for="password">Password: </label>
        <input type="password" onChange={(e)=>{setPassword(e.target.value)}}/>
        <br/><br/>
        <label for="role">Role: </label>
        <input type="text" onChange={(e)=>{setRole(e.target.value)}}/>
        <br/><br/>
        <button onClick={handleSubmit}>Submit</button>
    </form>
</div>
);
}
export default Register;