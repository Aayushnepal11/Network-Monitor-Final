import { useEffect, useState } from 'react';
import './App.css';
import {Route, Routes, useNavigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Home from './pages/Home';
import Services from './pages/Services';
import Analyzer from './pages/Analyzer';
import LoginComponent from './pages/Login';
import Scanner from './pages/Scanner';
import UserResetPasswordComponent from './components/UserResetPassword';
import Devices_Interfaces from './components/Devices/Devices_Interface';
import Devices_Versions from './components/Devices/Devices_Versions';
import Devices_RunningConfig from './components/Devices/Devices_RunningConfig';
import GraphComponent from './components/Monitoring/GraphMonitoring';
import PacketCapture from './components/Analyzing/PacketCapture';
import LogoutComponent from './components/LogoutComponent';
import ScanningComponent from './components/Scanning/ScanningComponent';


const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const token = localStorage.getItem('apiToken')

  useEffect(() => {
    if (token) {
      setIsLoggedIn(true)
    }
  }, [])
  return (
    <>
      <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/service" element={<Services />}></Route>
      <Route path="/scanner" element={<Scanner />}></Route>
      <Route path="/analyzer" element={<Analyzer />}></Route>
      <Route path="/login" element={<LoginComponent />}></Route>
      <Route path="/reset-password/:uid/:token" element={<UserResetPasswordComponent />}></Route>
      <Route path="/dashboard" element={<Dashboard />}></Route>
      <Route path="/profile" element={<Profile />} />
      <Route path='/devices/interfaces' element={<Devices_Interfaces/>} />
      <Route path='/devices/versions' element={<Devices_Versions/>} />
      <Route path='/devices/running-config' element={<Devices_RunningConfig/>} />
      <Route path='/network/monitoring' element={<GraphComponent/>} />
      <Route path='/packet-capture' element={<PacketCapture />} />
      <Route path='/logout' element={<LogoutComponent />} />
      <Route path='/scanning' element={<ScanningComponent />} />
    </Routes>
    </>
    

  )
}



export default App;
