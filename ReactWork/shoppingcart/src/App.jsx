import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import './App.css'
import Login from './component/Login'
import Registration from './component/Registration'
import Dashboard from './component/Dashboard'
import MainLayout from './component/MainLayout'
import reactLogo from './assets/react.svg';
import vitelogo from '/vite.svg';

function App() {
  const[LogData,setLogData]=useState();
  return (
    <BrowserRouter>
      <Routes>
        {}
        <Route path="/" element={<Navigate to="/mainlayout" />} />

        {}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/mainlayout" element={<MainLayout />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
