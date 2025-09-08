export default function Profile(){
    const userdetails=JSON.parse(localStorage.getItem("formdata"));
    return(
        <div>
             <h3>Welcome user</h3>   
             <p>{userdetails.username}</p>
             <p>{userdetails.password}</p>
             <p>{userdetails.roles}</p>
        </div>
    );
}