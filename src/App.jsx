import './App.css'
import Login from './components/Login/Login'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Secteur from './components/Secteur/Secteur';
import Dashboard from './components/Dashboard/Dashboard';

function App() {

  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/Dashboard' element={<Dashboard />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
