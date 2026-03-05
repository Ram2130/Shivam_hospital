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
  Target,Building,Bed
} from 'lucide-react';
 
function About() {

    const stats = [
    { number: '40', label: 'Hospital Beds', icon: Bed },
    { number: '3', label: 'Operation Theaters', icon: Target },
    { number: '6', label: 'ICU Beds', icon: Heart },
    { number: '8', label: 'Cottage Rooms', icon: Building },
    { number: '24/7', label: 'Emergency Care', icon: Clock },
    { number: '8+', label: 'Specialties', icon: Stethoscope }
  ];
  return (
     <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">


         {/* Stats Section */}
              <div className="bg-white py-12 shadow-sm">
                <div className="max-w-7xl mx-auto px-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {stats.map((stat, index) => (
                      <div key={index} className="text-center">
                        <div className="flex justify-center mb-3">
                          <div className="bg-blue-100 p-3 rounded-full">
                            <stat.icon className="h-8 w-8 text-blue-600" />
                          </div>
                        </div>
                        <div className="text-2xl font-bold text-gray-800 mb-1">{stat.number}</div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
        
              {/* About Section */}
              <div className="py-16 bg-gradient-to-r from-blue-50 to-white">
                <div className="max-w-7xl mx-auto px-4">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                      <h2 className="text-3xl font-bold text-gray-800 mb-6">About Shivam Hospital</h2>
                      <p className="text-lg text-gray-600 mb-6">
                        Shivam Hospital is a 40-bedded multi-specialty hospital situated in Bhilwara, Rajasthan. 
                        We provide all kinds of medical facilities at one place with an experienced and excellent 
                        team of doctors, nursing staff, and paramedical staff.
                      </p>
                      <p className="text-gray-600 mb-6">
                        Recognized as one of the best multi-specialty hospitals in Rajasthan, we offer comprehensive 
                        healthcare services including Urology, General Medicine, Orthopedic Surgery, ENT, Radiology, 
                        ICU and Critical Care, Endoscopy, Clinical Pathology, X-ray, and Physiotherapy - all available 24x7.
                      </p>
                      <div className="space-y-3">
                        {[
                          'Experienced team of specialist doctors',
                          'State-of-the-art medical equipment',
                          '24/7 emergency and critical care services',
                          'Comprehensive diagnostic facilities',
                          'Patient-centered healthcare approach'
                        ].map((item, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                            <span className="text-gray-700">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  
                  </div>
                </div>
              </div>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
       

        {/* Mission & Vision Cards */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div className="group">
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-l-4 border-blue-500 group-hover:transform group-hover:scale-105">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center mr-4">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                To provide accessible, high-quality, and comprehensive medical services using advanced 
                technology and a dedicated team of professionals, ensuring the health and well-being of 
                every patient and the community we serve.
              </p>
            </div>
          </div>

          <div className="group">
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-l-4 border-teal-500 group-hover:transform group-hover:scale-105">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center mr-4">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                To be the leading and most trusted healthcare provider in our community, delivering 
                unparalleled medical excellence and compassionate, patient-centered care to every life we touch.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Shield, title: "Trust & Safety", desc: "Highest medical standards and safety protocols", color: "blue" },
            { icon: Award, title: "Excellence", desc: "Award-winning professionals and cutting-edge technology", color: "purple" },
            { icon: Heart, title: "Compassion", desc: "Patient-centered care with genuine human connection", color: "red" },
            { icon: Zap, title: "Innovation", desc: "Latest medical advances and treatment methodologies", color: "yellow" }
          ].map((value, index) => (
            <div key={index} className="group text-center">
              <div className={`w-20 h-20 bg-gradient-to-br from-${value.color}-400 to-${value.color}-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                <value.icon className="h-10 w-10 text-white" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h4>
              <p className="text-gray-600 leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg">
                      <h3 className="text-2xl font-semibold text-gray-800 mb-6">Quick Contact</h3>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <MapPin className="h-5 w-5 text-blue-600" />
                          <span>Bhilwara, Rajasthan</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Phone className="h-5 w-5 text-blue-600" />
                          <span>Emergency: Available 24/7</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Clock className="h-5 w-5 text-blue-600" />
                          <span>24/7 Emergency Services</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Ambulance className="h-5 w-5 text-blue-600" />
                          <span>Ambulance Service Available</span>
                        </div>
                      </div>
                      <button className="w-full mt-6 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                        Book Appointment
                      </button>
                    </div>
    </section>
  )
}

export default About