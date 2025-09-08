import React,{useState} from "react";
export default function SignUp(){

    const[name,Setname]=useState("");
    const[email,Setemail]=useState("");
    const[password,Setpassword]=useState("");
    const[submitted,Setsubmitted]=useState("");

    function handleSubmit(e) {
        e.preventDefault(); //to avoid page reloading
        Setsubmitted(true);
    }

    return (
        <div className="container mt-5" style ={{maxWidth: "400px"}}>
            <h2 className="text-center">Sign Up</h2> 
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Full Name" className="form-control my-2" value={name} 
                onChange={(e)=>Setname(e.target.value)} required/>

                <input type="email" placeholder="email" className="form-control my-2" value={email} 
                onChange={(e)=>Setemail(e.target.value)} required/>

              <input type="password" placeholder="Password" className="form-control my-2" value={password} 
                onChange={(e)=>Setpassword(e.target.value)} required/>

                <button className="btn btn-primary w-100">Sign Up</button>

            </form>
            {submitted && (
                <div className="alert alert-success mt-3">
                    <h5>Registered Successfully</h5>
                    <p><strong>Name: </strong>{name}</p>
                    <p><strong>Email: </strong>{email}</p>
                    </div>
            )

            }
        </div>
    );


}