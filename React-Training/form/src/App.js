import './App.css';
import Form from './Components/Form';
import Welcome from './Components/Welcome';
import Errors from './Components/Errors';
import { BrowserRouter, Router, Routes, Route } from 'react-router-dom';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Router>
        <Routes>
          <Route path="/" element={<Form/>}/>
          <Route path="/welcome" element={<Welcome/>}/>
          <Route path="/errors" element={<Errors/>}/>
        </Routes>
      </Router>
      </BrowserRouter>
      <Form/>
    </div>
  );
}

export default App;
