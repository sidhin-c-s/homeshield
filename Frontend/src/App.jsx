import './App.css'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import Home from './Components/Home/Home'
import Navbar from "./Components/Navbar/Navbar"
import Dashboard from './Components/Dashboard/Dashboard'
import AboutUs from './Components/About Us/AboutUs'
import Insights from './Components/Insights/Insights'
import FaceRecognition from './Components/Face Recognition/FaceRecognition'

function App() {

  return (
    <>
      <Navbar />
      <Router>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/dashboard" element={<Dashboard/>}></Route>
        <Route path="/about-us" element={<AboutUs/>}></Route>
        <Route path="/insights" element={<Insights/>}></Route>
        <Route path='/face-recognition' element={<FaceRecognition />}></Route>
      </Routes>
    </Router>
    </>
  )
}

export default App
