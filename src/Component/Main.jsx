import React, { useState, useEffect } from 'react';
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
import HospitalHeroCarousel from './HospitalHeroCarousel';
import Navbar from './Navbar';
import Footer from './Footer';
import About from './About';
import Services from './Services';
import Doctor from './Doctor';
import Contact from './Contact';
import HomeSections from './HomeSection';
import HospitalHome from './HomeSection';

    const ShivamHospitalWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Header Component with Floating Design
     

  // Revolutionary Hero Section
  // const HeroSection = () => (
  //   <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-800 overflow-hidden">
  //     {/* Animated Background Elements */}
  //     <div className="absolute inset-0">
  //       <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
  //       <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
  //       <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
  //     </div>

  //     {/* Floating Medical Icons */}
  //     <div className="absolute inset-0 overflow-hidden">
  //       <Heart className="absolute top-1/4 left-1/4 h-8 w-8 text-white/20 animate-bounce" style={{animationDelay: '0s'}} />
  //       <Stethoscope className="absolute top-1/3 right-1/4 h-6 w-6 text-white/20 animate-bounce" style={{animationDelay: '1s'}} />
  //       <Activity className="absolute bottom-1/3 left-1/3 h-7 w-7 text-white/20 animate-bounce" style={{animationDelay: '2s'}} />
  //     </div>

  //     <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
  //       <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
  //         {/* Left Content */}
  //         <div className="space-y-8">
  //           <div className="space-y-6">
  //             <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-blue-200 text-sm font-medium">
  //               <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
  //               भीलवाड़ा का विश्वसनीय अस्पताल
  //             </div>
              
  //             <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
  //               Your Health,
  //               <span className="block bg-gradient-to-r from-teal-300 to-blue-300 bg-clip-text text-transparent">
  //                 Our Mission
  //               </span>
  //             </h1>
              
  //             <p className="text-xl text-blue-100 max-w-2xl leading-relaxed">
  //               Advanced medical care meets compassionate service at Shivam Hospital. 
  //               Where innovation, dedication, and excellence come together for your wellbeing.
  //             </p>
  //           </div>

  //           {/* Value Propositions */}
  //           <div className="grid grid-cols-3 gap-4">
  //             <div className="text-center">
  //               <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-2">
  //                 <Target className="h-6 w-6 text-blue-300" />
  //               </div>
  //               <p className="text-blue-200 font-semibold">Dedication</p>
  //             </div>
  //             <div className="text-center">
  //               <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center mx-auto mb-2">
  //                 <Heart className="h-6 w-6 text-teal-300" />
  //               </div>
  //               <p className="text-teal-200 font-semibold">Compassion</p>
  //             </div>
  //             <div className="text-center">
  //               <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-2">
  //                 <Award className="h-6 w-6 text-purple-300" />
  //               </div>
  //               <p className="text-purple-200 font-semibold">Excellence</p>
  //             </div>
  //           </div>
            
  //           {/* CTA Buttons */}
  //           <div className="flex flex-col sm:flex-row gap-4">
  //             <button className="group bg-gradient-to-r from-blue-500 to-teal-500 text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-3">
  //               <Calendar className="h-5 w-5" />
  //               <span>Book Appointment</span>
  //               <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
  //             </button>
              
  //             <button className="group border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 flex items-center justify-center space-x-3">
  //               <Play className="h-5 w-5" />
  //               <span>Virtual Tour</span>
  //             </button>
  //           </div>
  //         </div>

  //         {/* Right Content - Interactive Stats Card */}
  //         <div className="relative">
  //           <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
  //             <div className="text-center mb-8">
  //               <h3 className="text-2xl font-bold text-white mb-2">Hospital at a Glance</h3>
  //               <p className="text-blue-200">Trusted by thousands in Bhilwara</p>
  //             </div>
              
  //             <div className="grid grid-cols-2 gap-6">
  //               <div className="text-center group cursor-pointer">
  //                 <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
  //                   <Users className="h-10 w-10 text-white" />
  //                 </div>
  //                 <div className="text-3xl font-bold text-white">15+</div>
  //                 <div className="text-blue-200 text-sm">Expert Doctors</div>
  //               </div>
                
  //               <div className="text-center group cursor-pointer">
  //                 <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
  //                   <Clock className="h-10 w-10 text-white" />
  //                 </div>
  //                 <div className="text-3xl font-bold text-white">24/7</div>
  //                 <div className="text-teal-200 text-sm">Emergency Care</div>
  //               </div>
                
  //               <div className="text-center group cursor-pointer">
  //                 <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
  //                   <Activity className="h-10 w-10 text-white" />
  //                 </div>
  //                 <div className="text-3xl font-bold text-white">5000+</div>
  //                 <div className="text-purple-200 text-sm">Successful Surgeries</div>
  //               </div>
                
  //               <div className="text-center group cursor-pointer">
  //                 <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
  //                   <Shield className="h-10 w-10 text-white" />
  //                 </div>
  //                 <div className="text-3xl font-bold text-white">100%</div>
  //                 <div className="text-green-200 text-sm">Safety Standards</div>
  //               </div>
  //             </div>

  //             {/* Emergency Contact Bar */}
  //             <div className="mt-8 bg-red-500/20 border border-red-400/30 rounded-2xl p-4">
  //               <div className="flex items-center justify-between">
  //                 <div>
  //                   <p className="text-red-200 text-sm">Emergency Helpline</p>
  //                   <p className="text-white font-bold text-lg">01482-350988</p>
  //                 </div>
  //                 <Ambulance className="h-8 w-8 text-red-300" />
  //               </div>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </section>
  // );

  // Innovative About Section
  // const AboutSection = () => (
  //   <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
  //     {/* Background Pattern */}
  //     <div className="absolute inset-0 opacity-5">
  //       <div className="absolute top-0 left-0 w-full h-full" style={{
  //         backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
  //       }}></div>
  //     </div>

  //     <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  //       {/* Section Header */}
  //       <div className="text-center mb-20">
  //         <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-700 text-sm font-semibold mb-4">
  //           <Globe className="h-4 w-4 mr-2" />
  //           About Shivam Hospital
  //         </div>
  //         <h2 className="text-5xl font-bold text-gray-900 mb-6">
  //           Healthcare Excellence
  //           <span className="block text-blue-600">Since Day One</span>
  //         </h2>
  //         <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
  //           A unit of AP Surgex, we're committed to transforming healthcare in Bhilwara through 
  //           advanced technology, compassionate care, and unwavering dedication to your wellbeing.
  //         </p>
  //       </div>

  //       {/* Mission & Vision Cards */}
  //       <div className="grid lg:grid-cols-2 gap-12 mb-20">
  //         <div className="group">
  //           <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-l-4 border-blue-500 group-hover:transform group-hover:scale-105">
  //             <div className="flex items-center mb-6">
  //               <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center mr-4">
  //                 <Target className="h-8 w-8 text-white" />
  //               </div>
  //               <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
  //             </div>
  //             <p className="text-gray-600 leading-relaxed text-lg">
  //               To provide accessible, high-quality, and comprehensive medical services using advanced 
  //               technology and a dedicated team of professionals, ensuring the health and well-being of 
  //               every patient and the community we serve.
  //             </p>
  //           </div>
  //         </div>

  //         <div className="group">
  //           <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-l-4 border-teal-500 group-hover:transform group-hover:scale-105">
  //             <div className="flex items-center mb-6">
  //               <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center mr-4">
  //                 <Eye className="h-8 w-8 text-white" />
  //               </div>
  //               <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
  //             </div>
  //             <p className="text-gray-600 leading-relaxed text-lg">
  //               To be the leading and most trusted healthcare provider in our community, delivering 
  //               unparalleled medical excellence and compassionate, patient-centered care to every life we touch.
  //             </p>
  //           </div>
  //         </div>
  //       </div>

  //       {/* Core Values Grid */}
  //       <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
  //         {[
  //           { icon: Shield, title: "Trust & Safety", desc: "Highest medical standards and safety protocols", color: "blue" },
  //           { icon: Award, title: "Excellence", desc: "Award-winning professionals and cutting-edge technology", color: "purple" },
  //           { icon: Heart, title: "Compassion", desc: "Patient-centered care with genuine human connection", color: "red" },
  //           { icon: Zap, title: "Innovation", desc: "Latest medical advances and treatment methodologies", color: "yellow" }
  //         ].map((value, index) => (
  //           <div key={index} className="group text-center">
  //             <div className={`w-20 h-20 bg-gradient-to-br from-${value.color}-400 to-${value.color}-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
  //               <value.icon className="h-10 w-10 text-white" />
  //             </div>
  //             <h4 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h4>
  //             <p className="text-gray-600 leading-relaxed">{value.desc}</p>
  //           </div>
  //         ))}
  //       </div>
  //     </div>
  //   </section>
  // );

  // Modern Services Section
  // const ServicesSection = () => {
  //   const services = [
  //     {
  //       title: "Advanced Surgery",
  //       subtitle: "सर्जरी विभाग",
  //       description: "General & Laparoscopic Surgery, Hernia Operations, Endoscopic Procedures",
  //       icon: <UserCheck className="h-10 w-10" />,
  //       gradient: "from-blue-500 to-blue-700",
  //       features: ["Minimally Invasive", "Quick Recovery", "Expert Surgeons"]
  //     },
  //     {
  //       title: "Orthopedics",
  //       subtitle: "हड्डी रोग विभाग", 
  //       description: "Joint Replacement, Arthroscopy, Fracture Treatment, Spine Surgery",
  //       icon: <Activity className="h-10 w-10" />,
  //       gradient: "from-green-500 to-green-700",
  //       features: ["Joint Replacement", "Sports Medicine", "Pain Management"]
  //     },
  //     {
  //       title: "General Medicine",
  //       subtitle: "मेडिसिन विभाग",
  //       description: "Diabetes Care, Cardiology, Pulmonology, Internal Medicine",
  //       icon: <Stethoscope className="h-10 w-10" />,
  //       gradient: "from-purple-500 to-purple-700",
  //       features: ["Preventive Care", "Chronic Disease", "Health Screening"]
  //     },
  //     {
  //       title: "Urology",
  //       subtitle: "यूरोलॉजी विभाग",
  //       description: "Kidney Stone Treatment, Urological Surgery, Endoscopic Procedures",
  //       icon: <Brain className="h-10 w-10" />,
  //       gradient: "from-teal-500 to-teal-700",
  //       features: ["Stone Treatment", "Prostate Care", "Kidney Health"]
  //     },
  //     {
  //       title: "ENT Specialist",
  //       subtitle: "कान, नाक, गला विशेषज्ञ",
  //       description: "Ear, Nose, Throat treatment and microsurgeries",
  //       icon: <Eye className="h-10 w-10" />,
  //       gradient: "from-orange-500 to-orange-700",
  //       features: ["Hearing Care", "Sinus Surgery", "Voice Disorders"]
  //     },
  //     {
  //       title: "Emergency Care",
  //       subtitle: "आपातकालीन सेवाएं",
  //       description: "24/7 Emergency Services, ICU, Critical Care, Ambulance",
  //       icon: <Ambulance className="h-10 w-10" />,
  //       gradient: "from-red-500 to-red-700",
  //       features: ["24/7 Available", "ICU Facility", "Trauma Care"]
  //     }
  //   ];

  //   return (
  //     <section className="py-24 bg-gradient-to-br from-slate-900 to-gray-900 text-white relative overflow-hidden">
  //       {/* Animated Background */}
  //       <div className="absolute inset-0">
  //         <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
  //         <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
  //       </div>

  //       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  //         <div className="text-center mb-20">
  //           <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-blue-300 text-sm font-semibold mb-6">
  //             <Activity className="h-4 w-4 mr-2" />
  //             Medical Services
  //           </div>
  //           <h2 className="text-5xl font-bold mb-6">
  //             Comprehensive
  //             <span className="block bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
  //               Healthcare Solutions
  //             </span>
  //           </h2>
  //           <p className="text-xl text-gray-300 max-w-3xl mx-auto">
  //             State-of-the-art medical services delivered by expert professionals using cutting-edge technology
  //           </p>
  //         </div>

  //         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
  //           {services.map((service, index) => (
  //             <div key={index} className="group relative">
  //               <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl">
  //                 <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
  //                   <div className="text-white">
  //                     {service.icon}
  //                   </div>
  //                 </div>
                  
  //                 <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
  //                 <p className="text-blue-300 text-sm mb-4 font-medium">{service.subtitle}</p>
  //                 <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                  
  //                 <div className="space-y-2 mb-6">
  //                   {service.features.map((feature, idx) => (
  //                     <div key={idx} className="flex items-center text-sm text-gray-400">
  //                       <CheckCircle className="h-4 w-4 text-green-400 mr-2 flex-shrink-0" />
  //                       {feature}
  //                     </div>
  //                   ))}
  //                 </div>
                  
  //                 <button className="w-full bg-gradient-to-r from-blue-500 to-teal-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center space-x-2 group">
  //                   <span>Learn More</span>
  //                   <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
  //                 </button>
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //     </section>
  //   );
  // };

  // Enhanced Doctors Section
  // const DoctorsSection = () => {
  //   const doctors = [
  //     { ico:"/image/abhishek.webp", name: "डॉ. अभिषेक पंवार", specialty: "Anesthesia / Critical Care", experience: "10+ Years", rating: 4.9 },
  //     { ico:"/image/Narendra.webp", name: "डॉ. नरेंद्र सिंह राणावत", specialty: "General Surgery", experience: "15+ Years", rating: 4.8 },
  //     { ico:"/image/pankaj.webp", name: "डॉ. पंकज इनाणी", specialty: "Orthopedic Surgery", experience: "12+ Years", rating: 4.9 },
  //     { ico:"/image/pankaj.webp", name: "डॉ. नीलम वर्मा", specialty: "General Medicine", experience: "8+ Years", rating: 4.7 },
  //     { ico:"/image/pankaj.webp", name: "डॉ. अनुपम भार्गव", specialty: "Urology", experience: "14+ Years", rating: 4.8 },
  //     { ico:"/image/Kailash.webp", name: "डॉ. जया माहेश्वरी", specialty: "ENT Specialist", experience: "11+ Years", rating: 4.9 }
  //   ];

  //   return (
  //     <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-teal-50 relative">
  //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  //         <div className="text-center mb-20">
  //           <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-700 text-sm font-semibold mb-6">
  //             <Users className="h-4 w-4 mr-2" />
  //             Medical Team
  //           </div>
  //           <h2 className="text-5xl font-bold text-gray-900 mb-6">
  //             Meet Our Expert
  //             <span className="block text-blue-600">Medical Specialists</span>
  //           </h2>
  //           <p className="text-xl text-gray-600 max-w-3xl mx-auto">
  //             Our team of highly qualified and experienced doctors are dedicated to providing you with the best possible care
  //           </p>
  //         </div> 
           
  //         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
  //           {doctors.map((doctor, index) => (
  //             <div key={index} className="group relative">
                
  //               <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group-hover:transform group-hover:scale-105">
  //                 {/* Doctor Avatar */}
  //                 <div className="relative bg-gradient-to-br from-blue-500 to-teal-500 p-8 text-center">
  //                   <img src={doctor.ico}/>
  //                   {/* <div className="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                    
  //                     <Stethoscope className="h-2 w-2 text-blue-600" />
                     
  //                   </div> */}
  //                   <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
  //                     <div className="flex items-center space-x-1">
  //                       <Star className="h-4 w-4 text-yellow-300 fill-current" />
                        
  //                       <span className="text-white text-sm font-medium">{doctor.rating}</span>
  //                     </div>
  //                   </div>
  //                 </div>

  //                 {/* Doctor Info */}
  //                 <div className="p-8">
  //                   <h3 className="text-2xl font-bold text-gray-900 mb-2">{doctor.name}</h3>
  //                   <p className="text-blue-600 font-semibold mb-2">{doctor.specialty}</p>
  //                   <p className="text-gray-500 text-sm mb-4">{doctor.experience}</p>
                    
  //                   <div className="flex justify-center space-x-1 mb-6">
  //                     {[...Array(5)].map((_, i) => (
  //                       <Star key={i} className={`h-4 w-4 ${i < Math.floor(doctor.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
  //                     ))}
  //                   </div>
                    
  //                   <button className="w-full bg-gradient-to-r from-blue-500 to-teal-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105">
  //                     Book Appointment
  //                   </button>
  //                 </div>
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //     </section>
  //   );
  // };

  // Contact Section
  // const ContactSection = () => (
  //   <section className="py-24 bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white relative overflow-hidden">
  //     {/* Background Effects */}
  //     <div className="absolute inset-0">
  //       <div className="absolute top-0 left-0 w-full h-full opacity-10">
  //         <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
  //         <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-teal-500/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
  //       </div>
  //     </div>

  //     <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  //       <div className="text-center mb-20">
  //         <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-blue-300 text-sm font-semibold mb-6">
  //           <Phone className="h-4 w-4 mr-2" />
  //           Contact Us
  //         </div>
  //         <h2 className="text-5xl font-bold mb-6">
  //           Get In Touch
  //           <span className="block bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
  //             We're Here for You
  //           </span>
  //         </h2>
  //         <p className="text-xl text-gray-300 max-w-3xl mx-auto">
  //           24/7 emergency services and expert medical care. Contact us for appointments, consultations, or any health-related queries.
  //         </p>
  //       </div>

  //       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
  //         {/* Phone Contact */}
  //         <div className="group">
  //           <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center hover:bg-white/10 transition-all duration-300 hover:transform hover:scale-105">
  //             <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
  //               <Phone className="h-8 w-8 text-white" />
  //             </div>
  //             <h3 className="text-2xl font-bold mb-4">Phone Numbers</h3>
  //             <div className="space-y-2">
  //               <p className="text-green-300 font-semibold">Emergency: 01482-350988</p>
  //               <p className="text-gray-300">Mobile: +91 730024848</p>
  //             </div>
  //             <button className="mt-4 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors">
  //               Call Now
  //             </button>
  //           </div>
  //         </div>

  //         {/* Email Contact */}
  //         <div className="group">
  //           <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center hover:bg-white/10 transition-all duration-300 hover:transform hover:scale-105">
  //             <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
  //               <Mail className="h-8 w-8 text-white" />
  //             </div>
  //             <h3 className="text-2xl font-bold mb-4">Email & Website</h3>
  //             <div className="space-y-2">
  //               <p className="text-blue-300 font-semibold text-sm">apsurgexprivatelimited@gmail.com</p>
  //               <p className="text-gray-300 text-sm">www.shivamhospitalbhilwara.com</p>
  //             </div>
  //             <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors">
  //               Send Email
  //             </button>
  //           </div>
  //         </div>

  //         {/* Location */}
  //         <div className="group md:col-span-2 lg:col-span-1">
  //           <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center hover:bg-white/10 transition-all duration-300 hover:transform hover:scale-105">
  //             <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
  //               <MapPin className="h-8 w-8 text-white" />
  //             </div>
  //             <h3 className="text-2xl font-bold mb-4">Visit Us</h3>
  //             <div className="space-y-1 text-sm">
  //               <p className="text-red-300 font-semibold">8-F-7, राजीव गांधी ऑडिटोरियम रोड़</p>
  //               <p className="text-gray-300">आर.सी. व्यास कॉलोनी</p>
  //               <p className="text-gray-300">भीलवाड़ा 311001 (राज.)</p>
  //             </div>
  //             <button className="mt-4 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors">
  //               Get Directions
  //             </button>
  //           </div>
  //         </div>
  //       </div>

  //       {/* Hospital Facilities */}
  //       <div className="text-center">
  //         <h3 className="text-3xl font-bold mb-12">Hospital Facilities</h3>
  //         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
  //           {[
  //             { name: 'Front Office', icon: Users },
  //             { name: 'I.C.U.', icon: Activity },
  //             { name: 'O.T.', icon: UserCheck },
  //             { name: 'Medical Store', icon: Shield },
  //             { name: 'Deluxe Ward', icon: Heart },
  //             { name: 'Laboratory', icon: Brain }
  //           ].map((facility, index) => (
  //             <div key={index} className="group">
  //               <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:transform hover:scale-105">
  //                 <facility.icon className="h-8 w-8 text-blue-400 mx-auto mb-3 group-hover:text-white transition-colors" />
  //                 <p className="text-sm text-gray-300 group-hover:text-white transition-colors font-medium">{facility.name}</p>
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //     </div>
  //   </section>
  // );

  // Footer Component
   

  return (
    <div className="min-h-screen bg-white">
       
       <HospitalHome/>
      
    
    </div>
  );
};

export default ShivamHospitalWebsite;