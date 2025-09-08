import { useNavigate } from "react-router-dom";

function Errors(){
    const FormErrors=JSON.parse(localStorage.getItem("formerrors"));
    const navigate=useNavigate();
    const goBack=()=>{
        localStorage.removeItem("formerrors")
        navigate("/")
    }
    return(
        <div>
            <h4>Errors</h4>
            <ul>
            {FormErrors.name&& <li>  <p>{FormErrors.name}</p>  </li>}
            {FormErrors.email && <li>  <p>{FormErrors.email}</p>  </li>}
            {FormErrors.phone &&<li>  <p>{FormErrors.phone}</p>  </li>}
            {FormErrors.dob && <li>  <p>{FormErrors.dob}</p>  </li>}
            {FormErrors.address && <li>  <p>{FormErrors.address}</p>  </li>}
            
            </ul>
            <button onClick={goBack}>Go back </button>
        </div>
    )
}
export default Errors;