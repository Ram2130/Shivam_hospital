 
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Users, 
  Award, 
  Shield, 
  ChevronRight,
  Menu,
  X,
  Star,
  Activity,
  Stethoscope,
  UserCheck,
  Ambulance,
  Calendar,
  CheckCircle,
  Play,
  ArrowRight,
  Heart,
  Brain,
  Eye,
  Zap,
  Globe,
  Target,
  Image
} from 'lucide-react';
 
const Navbar = () => {
    const navItems = [
    { path: '/', label: 'Home',index:"1" },
    { path: '/service', label: 'Services',index:"2" },
    { path: '/doctor', label: 'Doctors',index:"3" },
    { path: '/about', label: 'About' ,index:"4"},
    { path: '/contact', label: 'Contact',index:"5" }
  ];

   const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [scrollY, setScrollY] = useState(0);
  
    useEffect(() => {
      const handleScroll = () => setScrollY(window.scrollY);
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);
  

  return (
   <>
    
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrollY > 50 
        ? 'bg-white/95 backdrop-blur-md shadow-2xl' 
        : 'bg-white/95 backdrop-blur-md shadow-2xl'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo Section */}
       <img
  src="/shivam_logo.png"
  alt="Shivam Hospital Logo"
  className="w-50 h-10 object-contain"
/>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.index}
                onClick={() => setActiveSection(item.label.toLowerCase())}
                className={`relative px-4 py-2 font-medium transition-all duration-300 ${
                  activeSection === item.label.toLowerCase()
                    ? scrollY > 50 
                      ? 'text-blue-600' 
                      : 'text-white'
                    : scrollY > 50 
                      ? 'text-gray-700 hover:text-blue-600' 
                      : ''
                }`}
              >
                 <Link to={item.path}>{item.label}</Link>
              
                {activeSection === item.label.toLowerCase() && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full"></div>
                )}
              </button>
            ))}
          </nav>

          {/* Emergency Button */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2">
              <Phone className="h-4 w-4" />
             <Link to="/Appoinment" >Emergency: 01482-350988</Link> 
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 rounded-lg transition-colors  text-gray-800
            `}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200">
          <div className="px-4 py-6 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.index}
                onClick={() => {
                  setActiveSection(item.label.toLowerCase());
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors font-medium"
              >
                <Link to={item.path}>{item.label}</Link>
              </button>
            ))}
            <button className="w-full bg-red-500 text-white px-4 py-3 rounded-lg font-semibold">
             <Link to="/Appoinment" >Emergency: 01482-350988</Link> 
            </button>
          </div>
        </div>
      )}
    </header>
  
   </>
  )
}

export default Navbar
