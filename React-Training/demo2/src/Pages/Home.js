import { Link } from "react-router-dom";

export default function Home(){

    const navStyle = {
        display: "flex",
        justifyContent: "center",
        gap: "2rem",
        padding: "1rem",
        background: "linear-gradient(to right, #6a11cb, #2575fc)",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
      };
    
      const linkStyle = {
        color: "white",
        textDecoration: "none",
        fontWeight: "bold",
        fontSize: "1.2rem",
        transition: "color 0.3s ease",
      };
    return (
    <div style={{textAlign: "center", padding: "2rem"}}>
        <nav style={navStyle}>
            <Link to="/" style={linkStyle}>Home</Link>
            <Link to="/about" style={linkStyle}>About</Link>
            <Link to="/contact" style={linkStyle}>Contact</Link>
            <Link to="/login" style={linkStyle}>Login</Link>

        </nav>
   
        <h1>This is the Home page</h1>
    </div>
    );
    
    
}