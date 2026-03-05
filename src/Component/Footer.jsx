import React from 'react'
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
  Target
} from 'lucide-react';
const Footer = ()=> {
  return (
    <>
  <footer className="bg-black text-white py-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Hospital Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-teal-600 rounded-xl flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 font-bold text-sm">APS</span>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold">SHIVAM Hospital</h3>
                <p className="text-gray-400 text-sm">A UNIT OF AP SURGEX</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              भीलवाड़ा का विश्वसनीय अस्पताल - Where Care Comes First. Your trusted healthcare partner providing world-class medical services with dedication, compassion, and excellence.
            </p>
            <div className="flex space-x-4">
              <button className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors">
                <Globe className="h-5 w-5" />
              </button>
              <button className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-lg flex items-center justify-center transition-colors">
                <Phone className="h-5 w-5" />
              </button>
              <button className="w-10 h-10 bg-red-600 hover:bg-red-700 rounded-lg flex items-center justify-center transition-colors">
                <Mail className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['About Hospital', 'Medical Services', 'Our Doctors', 'Book Appointment', 'Emergency Care', 'Patient Portal'].map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center space-x-2">
                    <ChevronRight className="h-4 w-4" />
                    <span>{link}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Emergency & Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Emergency Contact</h4>
            <div className="space-y-4">
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                <p className="text-red-400 font-semibold text-sm mb-1">24/7 Emergency</p>
                <p className="text-white font-bold text-lg">01482-350988</p>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                <p className="text-blue-400 font-semibold text-sm mb-1">General Inquiry</p>
                <p className="text-white font-bold">+91 730024848</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 Shivam Hospital, Bhilwara. All rights reserved. | A Unit of AP Surgex Private Limited
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
    </>
  )
}

export default Footer
