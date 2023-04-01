import './App.css'
import Login from './components/Login/Login'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PrivateRoute from './utils/PrivateRoute';
import AuthContext, { AuthProvider } from './context/AuthContext';
import React, { useContext } from 'react';
import Dashboard from './components/Dashboard/Dashboard';
import DataEntry from './components/DataEntry/DataEntry';

function App() {
  let { user } = useContext(AuthContext)
  
  return (
    <div className="App">
      <Router>
      <AuthProvider>
          
          <Routes>
              <Route path='/login' element={<Login />} />
            <Route path='/' element={<PrivateRoute user={user}><Dashboard /></PrivateRoute>} />
            <Route path='/add/secteur/education' element={ <DataEntry/>} />
          </Routes>
          
      </AuthProvider>
      </Router>
    </div>
  )
}

export default App
