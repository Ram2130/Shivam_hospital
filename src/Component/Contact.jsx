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
function Contact() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-teal-500/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-blue-300 text-sm font-semibold mb-6">
            <Phone className="h-4 w-4 mr-2" />
            Contact Us
          </div>
          <h2 className="text-5xl font-bold mb-6">
            Get In Touch
            <span className="block bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
              We're Here for You
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            24/7 emergency services and expert medical care. Contact us for appointments, consultations, or any health-related queries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {/* Phone Contact */}
          <div className="group">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center hover:bg-white/10 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Phone Numbers</h3>
              <div className="space-y-2">
                <p className="text-green-300 font-semibold">Emergency: 01482-350988</p>
                <p className="text-gray-300">Mobile: +91 730024848</p>
              </div>
              <button className="mt-4 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors">
                Call Now
              </button>
            </div>
          </div>

          {/* Email Contact */}
          <div className="group">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center hover:bg-white/10 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Email & Website</h3>
              <div className="space-y-2">
                <p className="text-blue-300 font-semibold text-sm">apsurgexprivatelimited@gmail.com</p>
                <p className="text-gray-300 text-sm">www.shivamhospitalbhilwara.com</p>
              </div>
              <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors">
                Send Email
              </button>
            </div>
          </div>

          {/* Location */}
          <div className="group md:col-span-2 lg:col-span-1">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center hover:bg-white/10 transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Visit Us</h3>
              <div className="space-y-1 text-sm">
                <p className="text-red-300 font-semibold">8-F-7, राजीव गांधी ऑडिटोरियम रोड़</p>
                <p className="text-gray-300">आर.सी. व्यास कॉलोनी</p>
                <p className="text-gray-300">भीलवाड़ा 311001 (राज.)</p>
              </div>
              <button className="mt-4 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors">
                Get Directions
              </button>
            </div>
          </div>
        </div>

        {/* Hospital Facilities */}
        <div className="text-center">
          <h3 className="text-3xl font-bold mb-12">Hospital Facilities</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: 'Front Office', icon: Users },
              { name: 'I.C.U.', icon: Activity },
              { name: 'O.T.', icon: UserCheck },
              { name: 'Medical Store', icon: Shield },
              { name: 'Deluxe Ward', icon: Heart },
              { name: 'Laboratory', icon: Brain }
            ].map((facility, index) => (
              <div key={index} className="group">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:transform hover:scale-105">
                  <facility.icon className="h-8 w-8 text-blue-400 mx-auto mb-3 group-hover:text-white transition-colors" />
                  <p className="text-sm text-gray-300 group-hover:text-white transition-colors font-medium">{facility.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>



{/* Map Section */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Location</h3>
            <p className="text-gray-400">Find us at Santokba Durlabhji Memorial Hospital, Jaipur</p>
          </div>
          
          <div className="relative group overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
            {/* Embedded Google Map */}
            <div className="w-full h-[450px] rounded-2xl overflow-hidden grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
              <iframe
                title="SDMH Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.1132644265554!2d75.80718537618957!3d26.899884460505125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db69804b32111%3A0xf675ed53298a0d4c!2sSantokba%20Durlabhji%20Memorial%20Hospital%20(SDMH)!5e0!3m2!1sen!2sin!4v1709695200000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            
            {/* Quick Map Info Overlay (Optional) */}
            <div className="absolute bottom-10 left-10 hidden lg:block bg-slate-900/90 backdrop-blur-md p-6 rounded-2xl border border-white/20 max-w-xs shadow-2xl">
              <div className="flex items-center gap-3 mb-2">
                <Ambulance className="text-red-500 h-6 w-6" />
                <span className="font-bold text-white">Ambulance</span>
              </div>
              <p className="text-2xl font-black text-green-400 mb-1">78499-09494</p>
              <p className="text-xs text-gray-400">Available 24/7 for emergency transport</p>
            </div>
          </div>
        </div>



      </div>
    </section>
  )
}

export default Contact