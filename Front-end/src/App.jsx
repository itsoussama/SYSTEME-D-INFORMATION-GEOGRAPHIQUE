import './App.css'
import Login from './components/Login/Login'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Secteur from './components/Secteur/Secteur';
import PrivateRoute from './utils/PrivateRoute';
import AuthContext, { AuthProvider } from './context/AuthContext';
import React, { useContext } from 'react';

function App() {
  let { user } = useContext(AuthContext)
  
  return (
    <div className="App">
      <Router>
      <AuthProvider>
          
          <Routes>
              <Route path='/login' element={<Login />} />
              <Route path='/' element={<PrivateRoute user={user}><Secteur /></PrivateRoute>} />
          </Routes>
          
      </AuthProvider>
      </Router>
    </div>
  )
}

export default App
