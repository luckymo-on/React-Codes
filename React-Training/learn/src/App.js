import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
// import Counter from './Components/Counter';
// import Form from './Components/Form';
// import Welcome from './Components/Welcome';
// import Errors from './Components/Errors';
// import Typetest from './Components/Typetest';
import Register from './Components/Register';
import Profile from './Components/Profile';

function App() {
  return (
    <div className="App">
      <header className="App-header">
       {/* <Counter/>
       <Typetest></Typetest>
      <Router>
       <Routes>
       <Route path="/" element={<Form/>}/>
        <Route path="/welcome" element={<Welcome/>}/>
        <Route path="/errors" element={<Errors/>}/>
       </Routes>
       </Router> */}
       <Router>
        <Routes>
          <Route path="/" element={ <Register/>}/>
          <Route path="/profile" element={ <Profile/>}/>
        </Routes>
       </Router>
      
      
      </header>
    </div>
  );
}

export default App;
