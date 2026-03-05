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
function Services() {

     const services = [
      {
        title: "Advanced Surgery",
        subtitle: "सर्जरी विभाग",
        description: "General & Laparoscopic Surgery, Hernia Operations, Endoscopic Procedures",
        icon: <UserCheck className="h-10 w-10" />,
        gradient: "from-blue-500 to-blue-700",
        features: ["Minimally Invasive", "Quick Recovery", "Expert Surgeons"]
      },
      {
        title: "Orthopedics",
        subtitle: "हड्डी रोग विभाग", 
        description: "Joint Replacement, Arthroscopy, Fracture Treatment, Spine Surgery",
        icon: <Activity className="h-10 w-10" />,
        gradient: "from-green-500 to-green-700",
        features: ["Joint Replacement", "Sports Medicine", "Pain Management"]
      },
      {
        title: "General Medicine",
        subtitle: "मेडिसिन विभाग",
        description: "Diabetes Care, Cardiology, Pulmonology, Internal Medicine",
        icon: <Stethoscope className="h-10 w-10" />,
        gradient: "from-purple-500 to-purple-700",
        features: ["Preventive Care", "Chronic Disease", "Health Screening"]
      },
      {
        title: "Urology",
        subtitle: "यूरोलॉजी विभाग",
        description: "Kidney Stone Treatment, Urological Surgery, Endoscopic Procedures",
        icon: <Brain className="h-10 w-10" />,
        gradient: "from-teal-500 to-teal-700",
        features: ["Stone Treatment", "Prostate Care", "Kidney Health"]
      },
      {
        title: "ENT Specialist",
        subtitle: "कान, नाक, गला विशेषज्ञ",
        description: "Ear, Nose, Throat treatment and microsurgeries",
        icon: <Eye className="h-10 w-10" />,
        gradient: "from-orange-500 to-orange-700",
        features: ["Hearing Care", "Sinus Surgery", "Voice Disorders"]
      },
      {
        title: "Emergency Care",
        subtitle: "आपातकालीन सेवाएं",
        description: "24/7 Emergency Services, ICU, Critical Care, Ambulance",
        icon: <Ambulance className="h-10 w-10" />,
        gradient: "from-red-500 to-red-700",
        features: ["24/7 Available", "ICU Facility", "Trauma Care"]
      }
    ];
  
    

    return (
      <section className="py-24 bg-gradient-to-br from-slate-900 to-gray-900 text-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-blue-300 text-sm font-semibold mb-6">
              <Activity className="h-4 w-4 mr-2" />
              Medical Services
            </div>
            <h2 className="text-5xl font-bold mb-6">
              Comprehensive
              <span className="block bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                Healthcare Solutions
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              State-of-the-art medical services delivered by expert professionals using cutting-edge technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group relative">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl">
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-white">
                      {service.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-blue-300 text-sm mb-4 font-medium">{service.subtitle}</p>
                  <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-400">
                        <CheckCircle className="h-4 w-4 text-green-400 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-blue-500 to-teal-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center space-x-2 group">
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  
}

export default Services