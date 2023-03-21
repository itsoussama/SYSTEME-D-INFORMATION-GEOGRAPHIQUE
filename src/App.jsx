import './App.css'
import Login from './components/Login/Login'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Secteur from './components/Secteur/Secteur';

function App() {

  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/secteur' element={<Secteur />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
