import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import  ShivamHospitalWebsite  from "./Component/Main";
import Navbar from './Component/Navbar';
import HospitalHeroCarousel from './Component/HospitalHeroCarousel';
import About from './Component/About';
import Services from './Component/Services';
import Doctor from './Component/Doctor';
import Contact from './Component/Contact';
import Footer from './Component/Footer';
import { AppointmentPage } from './Component/Appoinment';
import ShivamHospitalServices from './Component/Facilate';

function App() {
  const [count, setCount] = useState(0) 

  return (
    <>

      <Router>
       
 <Navbar />
      <HospitalHeroCarousel/>

      <Routes>
        <Route path="/" element={<ShivamHospitalWebsite />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service" element={<ShivamHospitalServices /> } />
        <Route path="/doctor" element={  <Doctor />} />
      <Route path="/Appoinment" element={  <AppointmentPage />} />
       
      </Routes>
         <Footer />
     
      

    </Router>
      
    
    </>
  )
}

export default App
