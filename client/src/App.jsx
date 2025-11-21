import React from 'react'
import {BrowserRouter as Router ,  Routes , Route} from "react-router-dom";
import {Toaster} from "react-hot-toast"


import Login from './pages/Auth/Login';
import SignUp from './pages/Auth/SignUp';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Home/Dashboard';
import interviewPrep from './pages/InterviewPrep/interviewPrep';

const App = () => {
  return (
    <div >
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/signUp" element={<SignUp/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/interview-prep/:sessionId" element={<interviewPrep/>}/>
        </Routes>
      </Router>

      <Toaster toastOptions={{
        className:"",
        style:{
          fontSize:"13px",
        },
      }}></Toaster>
      
    </div>
  )
}

export default App
