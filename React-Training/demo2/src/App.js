// import './App.css';
// import VehicleForm from './Components/VehicleForm';
// import validateVehicle from './Components/ValidateVehicle';
// import DarkMode from './Components/DarkMode';
// function App() {

//   return (
   
//        <div className="App"style={{height:"100vh",
//         background: "radial-gradient(circle, #ff7e5f,rgb(186, 114, 235))",
//        display:"flex",justifyContent: "center",  alignItems: "center",fontSize:"1rem"}} >
//       <h1>Vehicle Management</h1>
//       <DarkMode/>
//       <VehicleForm />
//       <validateVehicle/>
//     </div>
   
//   );
// }

// export default App;

import './App.css';
import { BrowserRouter as Router,Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Login from './Pages/Login';


function App(){
  return (
    <Router>
    <Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/about" element={<About/>} />
    <Route path="/contact" element={<Contact/>} />
    <Route path="/login" element={<Login/>} />
    </Routes>
    </Router>

  );
}

export default App;
