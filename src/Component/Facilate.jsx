import React, { useState } from 'react';
import { 
  Heart, 
  Stethoscope, 
  Activity, 
  Zap, 
  Eye, 
  Bone, 
  Users, 
  Shield, 
  Clock, 
  Star,
  MapPin,
  Phone,
  Calendar,
  CheckCircle,
  Building,
  Bed,
  Ambulance,
  TestTube,
  X,
  Scissors,
  Brain,
  Ear,
  
  Pill,
  Target
} from 'lucide-react';

const ShivamHospitalServices = () => {
  const [activeTab, setActiveTab] = useState('specialists');

  // Specialists data
  const specialists = [
    {
      id: 'general-surgery',
      title: 'General Surgery',
      icon: Scissors,
      description: 'Comprehensive surgical procedures with experienced surgeons',
      services: ['Laparoscopic Surgery', 'Hernia Repair', 'Appendectomy', 'Gallbladder Surgery', 'Emergency Surgery'],
      color: 'bg-blue-500'
    },
    {
      id: 'orthopedics',
      title: 'Orthopedics Surgery',
      icon: Bone,
      description: 'Specialized bone and joint treatment with advanced surgical techniques',
      services: ['Joint Replacement', 'Fracture Treatment', 'Arthroscopy', 'Spine Surgery', 'Sports Injuries'],
      color: 'bg-green-500'
    },
    {
      id: 'general-medicine',
      title: 'General Medicine',
      icon: Stethoscope,
      description: 'Comprehensive internal medicine and primary healthcare',
      services: ['Diabetes Management', 'Hypertension Care', 'Fever Treatment', 'Health Check-ups', 'Chronic Disease Management'],
      color: 'bg-purple-500'
    },
    {
      id: 'urology',
      title: 'Urology',
      icon: Pill,
      description: 'Expert treatment for urinary tract and male reproductive system',
      services: ['Kidney Stone Treatment', 'Prostate Care', 'UTI Treatment', 'Male Infertility', 'Urological Surgery'],
      color: 'bg-orange-500'
    },
    {
      id: 'ent',
      title: 'ENT (Ear, Nose & Throat)',
      icon: Stethoscope,
      description: 'Specialized care for ear, nose, throat, and head-neck conditions',
      services: ['Hearing Tests', 'Sinus Treatment', 'Throat Surgery', 'Voice Disorders', 'Sleep Apnea Treatment'],
      color: 'bg-pink-500'
    },
    {
      id: 'anesthesia',
      title: 'Anesthesia',
      icon: Shield,
      description: 'Safe and comfortable anesthesia services for all surgical procedures',
      services: ['General Anesthesia', 'Regional Anesthesia', 'Local Anesthesia', 'Pain Management', 'Critical Care'],
      color: 'bg-indigo-500'
    },
    {
      id: 'pathology',
      title: 'Clinical Pathology',
      icon: TestTube,
      description: 'Accurate diagnostic testing and laboratory services available 24/7',
      services: ['Blood Tests', 'Urine Analysis', 'Biopsy Reports', 'Microbiology', 'Biochemistry Tests'],
      color: 'bg-red-500'
    },
    {
      id: 'physiotherapy',
      title: 'Physiotherapy',
      icon: Activity,
      description: 'Rehabilitation and physical therapy services for recovery and wellness',
      services: ['Post-Surgery Rehabilitation', 'Sports Injury Recovery', 'Pain Management', 'Mobility Training', 'Exercise Therapy'],
      color: 'bg-teal-500'
    }
  ];

  // Facilities data
  const facilities = [
    {
      id: 'diagnostic',
      title: 'Diagnostic Services',
      icon: TestTube,
      items: [
        { name: 'X-Ray', description: '24/7 digital X-ray services', available: '24/7' },
        { name: 'ECG', description: 'Electrocardiogram testing', available: '24/7' },
        { name: 'BERA', description: 'Brainstem Evoked Response Audiometry', available: 'Daily' },
        { name: 'Audiometry', description: 'Hearing assessment tests', available: 'Daily' },
        { name: 'Endoscopy', description: 'Advanced endoscopic procedures', available: 'Scheduled' }
      ]
    },
    {
      id: 'icu',
      title: 'Intensive Care Unit',
      icon: Heart,
      items: [
        { name: '6 Bedded ICU', description: 'Surgical and Medical ICU with advanced monitoring', available: '24/7' },
        { name: 'Critical Care', description: 'Emergency and critical patient care', available: '24/7' },
        { name: 'RMO 24x7', description: 'Resident Medical Officer on duty', available: '24/7' },
        { name: 'Clinical Health Assistant', description: 'Trained healthcare support staff', available: '24/7' }
      ]
    },
    {
      id: 'accommodation',
      title: 'Patient Accommodation',
      icon: Bed,
      items: [
        { name: '40 Bedded Hospital', description: 'Multi-specialty patient beds', available: 'Always' },
        { name: 'Super Deluxe Cottage', description: 'Premium private rooms (4 rooms)', available: 'Bookable' },
        { name: 'Deluxe Cottage', description: 'Comfortable private rooms (4 rooms)', available: 'Bookable' },
        { name: 'General Wards', description: 'Standard patient accommodation', available: 'Always' }
      ]
    },
    {
      id: 'operation-theater',
      title: 'Operation Theaters',
      icon: Target,
      items: [
        { name: '2 Semi Modular OT', description: 'Advanced semi-modular operation theaters', available: 'Scheduled' },
        { name: '1 Modular OT', description: 'Fully equipped modular operation theater', available: 'Scheduled' },
        { name: 'Sterile Environment', description: 'Infection-free surgical environment', available: 'Always' },
        { name: 'Advanced Equipment', description: 'Latest surgical instruments and monitors', available: 'Always' }
      ]
    },
    {
      id: 'support-services',
      title: 'Support Services',
      icon: Clock,
      items: [
        { name: 'Emergency Care', description: 'Round-the-clock emergency services', available: '24/7' },
        { name: 'Pathology Lab', description: 'Complete diagnostic laboratory', available: '24/7' },
        { name: 'Medical Store', description: 'In-house pharmacy services', available: '24/7' },
        { name: 'Ambulance Service', description: 'Emergency ambulance with life support', available: '24/7' }
      ]
    }
  ];

  

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Shivam Hospital</h1>
            <p className="text-xl text-blue-100 mb-2">40 Bedded Multi-Specialty Hospital</p>
            <div className="flex items-center justify-center space-x-2 text-blue-200">
              <MapPin className="h-5 w-5" />
              <span>Bhilwara, Rajasthan</span>
            </div>
          </div>
        </div>
      </div>

      

      {/* Navigation Tabs */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8 overflow-x-auto">
            <button
              onClick={() => setActiveTab('specialists')}
              className={`py-4 px-6 font-semibold transition-colors border-b-2 ${
                activeTab === 'specialists'
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-blue-600'
              }`}
            >
              Medical Specialists
            </button>
            <button
              onClick={() => setActiveTab('facilities')}
              className={`py-4 px-6 font-semibold transition-colors border-b-2 ${
                activeTab === 'facilities'
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-blue-600'
              }`}
            >
              Facilities & Infrastructure
            </button>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          {activeTab === 'specialists' && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Medical Specialists</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Our team of experienced specialists provides comprehensive healthcare across multiple medical disciplines
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {specialists.map((specialist) => (
                  <div key={specialist.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                    <div className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className={`${specialist.color} p-3 rounded-lg flex-shrink-0`}>
                          <specialist.icon className="h-8 w-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-gray-800 mb-2">{specialist.title}</h3>
                          <p className="text-gray-600 mb-4">{specialist.description}</p>
                          <div className="space-y-2">
                            <h4 className="font-medium text-gray-800">Services Include:</h4>
                            <div className="grid grid-cols-1 gap-1">
                              {specialist.services.map((service, index) => (
                                <div key={index} className="flex items-center space-x-2">
                                  <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                                  <span className="text-sm text-gray-600">{service}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* RMO Section */}
              <div className="mt-12 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-8">
                <div className="text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-2">24/7 Medical Support</h3>
                  <p className="text-gray-600 mb-4">
                    Resident Medical Officer (RMO) available round-the-clock for in-house medical emergencies
                  </p>
                  <div className="flex justify-center space-x-6 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-green-600" />
                      <span>24/7 In-House Doctor</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Heart className="h-4 w-4 text-green-600" />
                      <span>Clinical Health Assistant</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'facilities' && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Facilities & Infrastructure</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  State-of-the-art medical facilities and infrastructure to support comprehensive healthcare delivery
                </p>
              </div>

              <div className="space-y-12">
                {facilities.map((facility) => (
                  <div key={facility.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
                      <div className="flex items-center space-x-4">
                        <div className="bg-white/20 p-3 rounded-lg">
                          <facility.icon className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-2xl font-semibold text-white">{facility.title}</h3>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {facility.items.map((item, index) => (
                          <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-semibold text-gray-800">{item.name}</h4>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                item.available === '24/7' 
                                  ? 'bg-green-100 text-green-700' 
                                  : 'bg-blue-100 text-blue-700'
                              }`}>
                                {item.available}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600">{item.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Need Medical Care?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Our experienced team is ready to provide you with the best healthcare services in Rajasthan
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Book Appointment
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Emergency Contact
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShivamHospitalServices;