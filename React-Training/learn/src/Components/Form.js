import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Form(){
    const [name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[phone,setPhone]=useState();
    const[dob,setDob]=useState();
    const[address,setAddress]=useState("");
    const[job,setJob]=useState("")
    const[errors,setErrors]=useState({});
    const[load,setLoad]=useState(false);

    const navigate=useNavigate();

    const handleSubmit=(e)=>{
        e.preventDefault();

        const input={name,email,phone,dob,address}
        localStorage.setItem("formdata",JSON.stringify(input));

        let Newerrors={}
        if(name.trim()===""){
            Newerrors.name="name not entered"
        }
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailRegex.test(email)){
            Newerrors.email="email not entered"
        }

        if(!phone && String(phone).length<10){
            Newerrors.phone="Phone number should be 10 digits"
        }

        const dobDate=new Date(dob)
        const newDate=new Date()
        if(!dob || dobDate>newDate){
            Newerrors.dob=`date should not be above ${newDate}`
        }

        if(address===""){
            Newerrors.address="Address not entered"
        }

        setLoad(true);
       setTimeout(() => {
       if(Object.keys(Newerrors).length>0){
        setErrors(Newerrors);
        localStorage.setItem("formerrors",JSON.stringify(Newerrors))
        navigate("/errors")
        return;
       }
       else{
        setErrors({})
        navigate("/welcome");
       }
    }, 1500);
    }

    useEffect(()=>{
const stored=JSON.parse(localStorage.getItem("formdata"));
if(stored){
    setName(stored.name || "");
    setEmail(stored.email||"");
}
    },[]);

return(
    <div>
       {load ? (
  <p>Validating...</p>
) : (
        <form onSubmit={handleSubmit}>
        <br/>
            <label for="name">Name:  </label>
            <input type="text"placeholder="Enter name" id="name"value={name} onChange={(e)=>{setName(e.target.value)}}/><br/><br/>
            {errors.name && <p style={{color:"red"}}>{errors.name}</p>}

            <label for="email">Email:  </label>
            <input type="email"placeholder="Enter email"id="email"value={email}onChange={(e)=>{setEmail(e.target.value)}}/><br/><br/>
            {errors.email &&<p style={{color:"red"}}>{errors.email}</p>}
  
            <label for="phone">Phone no:  </label>
            <input type="number"placeholder="Enter phone no" id="phone"value={phone} onChange={(e)=>{setPhone(e.target.value)}}/><br/><br/>
            {errors.phone &&<p style={{color:"red"}}>{errors.phone}</p>}

            <label for="dob">DOB:  </label>
            <input type="date"placeholder="Enter date" id="dob"value={dob} onChange={(e)=>{setDob(e.target.value)}}/><br/><br/>
            {errors.dob &&<p style={{color:"red"}}>{errors.dob}</p>}

            <label for="address">Address:  </label>
            <textarea id="address"value={address} onChange={(e)=>{setAddress(e.target.value)}}></textarea><br/><br/>
            {errors.address &&<p style={{color:"red"}}>{errors.address}</p>}



            <select id="job"value={job} onChange={(e)=>{setJob(e.target.value)}}>
                <option value={""}></option>
                <option value="student">Student</option>
                <option value="working">Working</option>
            </select><br/><br/>
            {errors.job &&<p style={{color:"red"}}>{errors.job}</p>}



            <button>Submit</button>
        </form>
        )}
    </div>
);
}
export default Form;