import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Form, Route, Router, Routes } from 'react-router-dom';
import Welcome from './Components/Welcome';
import Errors from './Components/Errors';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      
        <Routes>
          <Route path="/" element={<Form/>}/>
          <Route path="/welcome" element={<Welcome/>}/>
          <Route path="/errors" element={<Errors/>}/>
        </Routes>
      
      </BrowserRouter>
      
    </div>
  );
}

export default App;
