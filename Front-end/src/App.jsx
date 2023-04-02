import './App.css'
import Login from './components/Login/Login'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Secteur from './components/Secteur/Secteur';
import PrivateRoute from './utils/PrivateRoute';
import AuthContext, { AuthProvider } from './context/AuthContext';
import React, { useContext } from 'react';
import ListEducation from './components/Education.jsx/ListEducation';
import AddEducation from './components/Education.jsx/Education_action/addEducation';
import Map from './components/Map/Map';
import UpdateEdu from './components/Education.jsx/Education_action/updateEducation';
import Dashboard from './components/Dashboard/Dashboard';
import DataEntry from './components/DataEntry/DataEntry';

function App() {
  let { user } = useContext(AuthContext)
  
  return (
    <div className="App">
      <Router>
      <AuthProvider>
          
          <Routes>
              {/* <Route path='/' element={<PrivateRoute user={user}><Secteur /></PrivateRoute>} /> */}
            <Route path='/' element={<PrivateRoute user={user}><Dashboard /></PrivateRoute>} />
              <Route path='/login' element={<Login />} />
              <Route path='/list-education' element={<PrivateRoute user={user}><ListEducation /></PrivateRoute>} />
              <Route path='/list-education/add' element={<PrivateRoute user={user}><AddEducation /></PrivateRoute>} />
              <Route path='/list-education/:id/update' element={<PrivateRoute user={user}><UpdateEdu /></PrivateRoute>} />
              <Route path='/map' element={<Map />} />
            <Route path='/add/secteur/education' element={ <DataEntry/>} />
          </Routes>
          
      </AuthProvider>
      </Router>
    </div>
  )
}

export default App
