import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, Heart, Users, Award, Clock } from 'lucide-react';

const HospitalHeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Sample hospital images and content
  const slides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Advanced Medical Care",
      subtitle: "State-of-the-art facilities with compassionate care",
      description: "Experience world-class healthcare with our team of expert physicians and cutting-edge technology.",
      stats: { patients: "50K+", doctors: "200+", rating: "4.9" }
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
      title: "Emergency Care 24/7",
      subtitle: "Always here when you need us most",
      description: "Our emergency department is equipped to handle any medical situation with immediate response.",
      stats: { response: "5min", availability: "24/7", specialists: "15+" }
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2087&q=80",
      title: "Specialized Treatment",
      subtitle: "Expert care for complex conditions",
      description: "Our specialized departments offer comprehensive treatment plans tailored to your unique needs.",
      stats: { departments: "25+", success: "98%", experience: "30yrs" }
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Patient-Centered Care",
      subtitle: "Your health, our priority",
      description: "We focus on providing personalized care that puts you and your family at the center of everything we do.",
      stats: { satisfaction: "99%", beds: "500+", staff: "1000+" }
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-blue-900 to-purple-900">
      {/* Navbar */}
      {/* <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-800">MediCare Plus</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Home</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Services</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Doctors</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">About</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Contact</a>
            </div>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors">
              Book Appointment
            </button>
          </div>
        </div>
      </nav> */}

      {/* Carousel Container */}
      <div className="relative h-full mt-16">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide 
                ? 'opacity-100 transform translate-x-0' 
                : index < currentSlide 
                  ? 'opacity-0 transform -translate-x-full' 
                  : 'opacity-0 transform translate-x-full'
            }`}
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/70 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative h-full flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="text-white space-y-6">
                    <div className="space-y-4">
                      <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                        {slide.title}
                      </h1>
                      <p className="text-xl lg:text-2xl text-blue-100 font-light">
                        {slide.subtitle}
                      </p>
                      <p className="text-lg text-gray-200 max-w-xl">
                        {slide.description}
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-6 pt-4">
                      {Object.entries(slide.stats).map(([key, value], idx) => (
                        <div key={idx} className="text-center">
                          <div className="text-2xl lg:text-3xl font-bold text-white">
                            {value}
                          </div>
                          <div className="text-sm text-blue-200 capitalize">
                            {key}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg">
                        Schedule Appointment
                      </button>
                      <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-900 transition-all">
                        Learn More
                      </button>
                    </div>
                  </div>

                  {/* Feature Icons */}
                  <div className="hidden lg:flex flex-col space-y-6 text-white">
                    <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-lg p-4">
                      <Users className="h-8 w-8 text-blue-300" />
                      <div>
                        <h3 className="font-semibold">Expert Team</h3>
                        <p className="text-sm text-gray-300">Certified medical professionals</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-lg p-4">
                      <Clock className="h-8 w-8 text-green-300" />
                      <div>
                        <h3 className="font-semibold">24/7 Service</h3>
                        <p className="text-sm text-gray-300">Round-the-clock care</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-lg p-4">
                      <Award className="h-8 w-8 text-yellow-300" />
                      <div>
                        <h3 className="font-semibold">Award Winning</h3>
                        <p className="text-sm text-gray-300">Recognized excellence</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all z-10"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all z-10"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Bottom Controls */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4 z-10">
          {/* Slide Indicators */}
          <div className="flex space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide 
                    ? 'bg-white scale-125' 
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>

          {/* Play/Pause Button */}
          <button
            onClick={togglePlayPause}
            className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-all ml-4"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
          <div 
            className="h-full bg-white transition-all duration-300"
            style={{ 
              width: `${((currentSlide + 1) / slides.length) * 100}%` 
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default HospitalHeroCarousel;