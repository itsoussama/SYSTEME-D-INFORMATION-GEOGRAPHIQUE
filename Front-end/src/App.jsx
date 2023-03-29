import './App.css'
import Login from './components/Login/Login'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Secteur from './components/Secteur/Secteur';
import PrivateRoute from './utils/PrivateRoute';
import AuthContext, { AuthProvider } from './context/AuthContext';
import React, { useContext } from 'react';
import ListEducation from './components/Education.jsx/ListEducation';
import AddEducation from './components/Education.jsx/Education_action/addEducation';

function App() {
  let { user } = useContext(AuthContext)
  
  return (
    <div className="App">
      <Router>
      <AuthProvider>
          
          <Routes>
              <Route path='/' element={<PrivateRoute user={user}><Secteur /></PrivateRoute>} />
              <Route path='/login' element={<Login />} />
              <Route path='/list-education' element={<PrivateRoute user={user}><ListEducation /></PrivateRoute>} />
              <Route path='/list-education/add' element={<PrivateRoute user={user}><AddEducation /></PrivateRoute>} />
          </Routes>
          
      </AuthProvider>
      </Router>
    </div>
  )
}

export default App
