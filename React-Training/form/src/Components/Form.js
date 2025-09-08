import { useState,useNavigate } from "react";
import React from "react";

// export function Form(){

//     const [name,setName]=useState("");
//     const [dob,setDob]=useState();
//     const [errors,setErrors]=useState([]);

//     const handleSubmit=(e)=>{
//         e.preventDefault();
//         if(name===""){
//             setErrors([...errors,"No name"]);
           
//         }
//         alert(errors[0]);
//     }
//     return(
//         <form >
//             <h2>Form</h2>
//             <label for="name">Name</label>
//             <input type="text" id="name" onChange={e=>setName(e.target.value)} /> <br/>
//             <label for="dob">Name</label>
//             <input type="Date" id="dob" onChange={e=>setName(e.target.value)}/><br/>
//             <button type='submit' onClick={handleSubmit}>Submit</button>
//         </form>
//     );
// }

const Form=()=>{

    const navigate=useNavigate();
    const[formData,setFormData]=useState({
        fullname:"",
        loan:""
    });
    
    const[errors,setErrors]=useState({});

    const handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value});
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        const validationErrors={};
        if(!formData.fullname){
            validationErrors.fullname="Name not ryt";
        }
        const amount=parseFloat(formData.loan);
        if(isNaN(amount)||amount<1000||amount>100000){
            validationErrors.loan="Loan between 1000 and 100000";
        }
        setErrors(validationErrors);
       
        if(Object.keys(validationErrors) === 0){
            navigate("/welcome");
        }
        else{
            navigate("/errors")
        }
    };


    return(
        <div>
            <h1 className="header">Loan Form</h1>
            <form className="form" onSubmit={handleSubmit}>
                <div>
                    <label>FullName: </label>
                    <input type="text"
                        value={formData.fullname}
                        id="name"
                        onChange={handleChange}
                    />
                    {errors.fullname &&<p className="error">{errors.fullname}</p>}
                </div>
                <div>
                    <label>LoanAmount: </label>
                    <input type="number"
                        value={formData.loan}
                        id="loan"
                        onChange={handleChange}
                    />
                    {errors.loan &&<p className="error">{errors.loan}</p>}
                </div>
            </form>
        </div>

    );

};

export default Form;