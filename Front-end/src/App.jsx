import React, { useContext } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import Dashboard from './components/Dashboard/Dashboard';
import Login from './components/Login/Login';
import AuthContext, { AuthProvider } from './context/AuthContext';
import PrivateRoute from './utils/PrivateRoute';
// import DataEntry from './components/DataEntry/DataEntry';
import DashboardEdu from './components/Dashboard/Education/DashboardEdu';
import DataEntry from './components/DataEntry/action/create/DataEntry';
import DataUpdate from './components/DataEntry/action/update/DataUpdate';
// import Test from './components/DataEntry/test';
import AddEducation from './components/Education.jsx/Education_action/addEducation';
import UpdateEdu from './components/Education.jsx/Education_action/updateEducation';
import ListEducation from './components/Dashboard/Education/ListEducation';
import Map from './components/Map/Map';
import AdminRoute from './utils/AdminRoute';

// import ShowEducation from './components/Education.jsx/Show/showEducation';
import ShowEducation from './components/DataEntry/action/show/showEducation';
import ConstructionPage from './components/ConstructionPage';

function App() {
  let { user } = useContext(AuthContext)

  return (
    <div className="App">
      <Router>
        <AuthProvider>

          <Routes>
            {/* <Route path='/' element={<PrivateRoute user={user}><Secteur /></PrivateRoute>} /> */}
            <Route path='/login' element={<Login />} />
            <Route path='/list-education' element={<PrivateRoute user={user}><ListEducation /></PrivateRoute>} />
            <Route path='/list-education/add' element={<PrivateRoute user={user}><AdminRoute user={user}><AddEducation /></AdminRoute></PrivateRoute>} />
            <Route path='/list-education/:id/update' element={<PrivateRoute user={user}><AdminRoute user={user}><UpdateEdu /></AdminRoute></PrivateRoute>} />
            <Route path='/education/:id/' element={<PrivateRoute user={user}><ShowEducation /></PrivateRoute>} />
            <Route path='/map' element={<Map />} />
            {/* ------------------------------------ */}
            <Route path='/' element={<PrivateRoute user={user}><Dashboard /></PrivateRoute>} />
            <Route path='/education' element={<PrivateRoute user={user}><DashboardEdu /></PrivateRoute>} />
            <Route path='/education/add/' element={<PrivateRoute user={user}><AdminRoute user={user}><DataEntry /></AdminRoute></PrivateRoute>} />
            <Route path='/education/:id/update' element={<PrivateRoute user={user}><DataUpdate /></PrivateRoute>} />
            {/* <Route path='/test' element={<Test />} /> */}
              <Route path='/education/:id/' element={<PrivateRoute user={user}><ShowEducation /></PrivateRoute>} />
              <Route path='/under_contruction' element={<PrivateRoute user={user}><ConstructionPage /></PrivateRoute>} />

            </Routes>

        </AuthProvider>
      </Router>
    </div>
  )
}

export default App
