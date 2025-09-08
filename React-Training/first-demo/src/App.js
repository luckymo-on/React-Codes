//import logo from './logo.svg';
import './App.css';
import Hi from './Components/Hi';
import Calc from './Components/Calc';
import Product from './Components/Product';
import { Pallete } from './Components/Pallete';
import SignUp from './Components/SignUp';
function App() {
  return (
    <div className="App"style={{backgroundColor:"black",color:"orange",textAlign:"center"}} >
       <Product/>
      
   <div className="row">
   <h1>Welcome to React JS</h1>
   <Hi/>
   <div className= "col-4"><Pallete/></div>
   <div className= "col-4"><SignUp/></div>
   <div className='col-4'><Calc/></div>
  
     </div>
     </div>
  );
}

export default App;
