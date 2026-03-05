import React, { useState, useEffect } from 'react';
import { 
  Bed, Target, Heart, Building, Clock, Stethoscope, 
  CheckCircle, Activity, UserCheck, Shield, X, Phone, 
  User, MessageSquare, Play, Image as ImageIcon, Star, Quote
} from 'lucide-react';
import Doctor from './Doctor';

function HospitalHome() {
  const [showPopup, setShowPopup] = useState(false);
  const [activeMediaTab, setActiveMediaTab] = useState('photos');

  // Trigger popup after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { number: '40', label: 'Hospital Beds', icon: Bed },
    { number: '3', label: 'Operation Theaters', icon: Target },
    { number: '6', label: 'ICU Beds', icon: Heart },
    { number: '8', label: 'Cottage Rooms', icon: Building },
    { number: '24/7', label: 'Emergency Care', icon: Clock },
    { number: '8+', label: 'Specialties', icon: Stethoscope }
  ];

  const departments = [
    { name: "Ear Nose Throat", desc: "Otolaryngology is a medical speciality focused on the ears, nose and throat.", icon: "👂" },
    { name: "Gynaecology & Obstetrics", desc: "Expert care for expectant mothers and women's health issues.", icon: "🤰" },
    { name: "Gastroenterology", desc: "Complete diagnosis and treatment of digestive system diseases.", icon: "🍕" },
    { name: "General Surgery", desc: "Advanced laparoscopic and general surgical procedures.", icon: "✂️" }
  ];

  const testimonials = [
    { name: "Rajesh Sharma", text: "The doctors here are extremely professional. The 24/7 emergency service saved my father's life.", rating: 5 },
    { name: "Priya Verma", text: "Cleanest hospital in Bhilwara. The nursing staff is very caring and attentive.", rating: 5 },
    { name: "Anil Gupta", text: "Best orthopedic treatment. I had my joint replacement here and I am walking fine now.", rating: 4 }
  ];

  return (
    <div className="bg-white font-sans text-slate-900">

        <Doctor/>
      
     

      {/* 2. ABOUT SECTION (Integrated from your provided info) */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img src="data:image/jpeg;base64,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" alt="Hospital" className="rounded-2xl shadow-lg mt-8" />
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=500" alt="Lab" className="rounded-2xl shadow-lg" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-red-600 text-white p-6 rounded-2xl shadow-xl hidden md:block">
              <p className="text-3xl font-bold">30+</p>
              <p className="text-sm">Years of Excellence</p>
            </div>
          </div>
          <div>
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Welcome to Shivam Hospital</span>
            <h2 className="text-4xl font-bold mt-4 mb-6 text-slate-900">Advanced Healthcare for a Better Life</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Shivam Hospital is a 40-bedded multi-specialty hospital situated in Bhilwara, Rajasthan. We provide comprehensive healthcare services including Urology, General Medicine, and ICU Care, available 24x7.
            </p>
            <div className="space-y-4 mb-8">
              {['Experienced Team of Specialists', 'State-of-the-art ICU & OT', '24/7 Pharmacy & Ambulance'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="font-medium text-gray-700">{item}</span>
                </div>
              ))}
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg">
              Learn More About Us
            </button>
          </div>
        </div>
      </section>

    

{/* 3. NEW & CREATIVE MEDIA GALLERY (Direct Display, No Tabs) */}
<section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-4">
    
    {/* Section Header */}
    <div className="text-center mb-16 border-b border-gray-100 pb-10">
      <h2 className="text-4xl font-bold text-slate-900 mb-4">Hospital Inside Look</h2>
      <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
        Explore our world-class facilities and dedication to clinical excellence through immersive video and photography.
      </p>
    </div>

    {/* Creative Media Grid Layout */}
    <div className="grid lg:grid-cols-5 gap-8 items-start">
      
      {/* LEFT: Prominent Introduction Video (60% Width) */}
      <div className="lg:col-span-3">
        <div className="bg-slate-950 rounded-[3rem] p-4 shadow-2xl shadow-blue-950/10 border-4 border-white group relative overflow-hidden aspect-[16/10]">
          <video 
            className="w-full h-full object-cover rounded-[2rem]"
            controls
            autoPlay
            muted
            loop
            poster="https://images.unsplash.com/photo-1505751172107-5962250d33c9?auto=format&fit=crop&q=80&w=1200"
          >
            <source src="https://media.gettyimages.com/id/2161754576/video/hospital-staff-meeting.mp4?s=mp4-640x640-gi&k=20&c=2zxSCRLs3-FtxgrrVM-cne7hPmF1wWOB5GxRV3S6bYI=" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          
          {/* Static Title Overlay */}
          <div className="absolute bottom-10 left-10 bg-black/60 backdrop-blur-sm p-5 rounded-2xl border border-white/10 max-w-sm">
             <h3 className="text-white text-xl font-bold">Welcome to Our Hospital</h3>
             <p className="text-gray-300 text-sm mt-1">A brief video introduction to our facilities and values.</p>
          </div>
        </div>
      </div>

      {/* RIGHT: Creative Mosaic of Photos (40% Width) */}
      <div className="lg:col-span-2 grid grid-cols-2 grid-rows-2 gap-6 h-full">
        
        {/* Photo 1: Operation Theater (Spans 2 columns) */}
        <div className="col-span-2 h-64 overflow-hidden rounded-3xl relative group border border-gray-100">
          <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="OT" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
            <p className="text-white font-semibold">Modern Operation Theater</p>
          </div>
        </div>

        {/* Photo 2: ICU */}
        <div className="overflow-hidden rounded-3xl group border border-gray-100 relative h-60">
          <img src="https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&q=80&w=500" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="ICU" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
            <p className="text-white text-xs font-medium">Critical Care (ICU)</p>
          </div>
        </div>

        {/* Photo 3: Laboratory */}
        <div className="overflow-hidden rounded-3xl group border border-gray-100 relative h-60">
          <img src="https://images.unsplash.com/photo-1579154235602-3c2051695a9b?auto=format&fit=crop&q=80&w=500" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Lab" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
            <p className="text-white text-xs font-medium">Diagnostic Lab</p>
          </div>
        </div>

      </div>

    </div>
  </div>
</section>


 












      {/* 4. DEPARTMENTS */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16">Specialized Departments</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {departments.map((dept, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-blue-500 hover:shadow-xl transition-all group">
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">{dept.icon}</div>
                <h3 className="text-xl font-bold text-blue-900 mb-3">{dept.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{dept.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-24 bg-blue-900 text-white overflow-hidden relative">
        <Quote className="absolute top-10 right-10 h-64 w-64 text-white/5 -rotate-12" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl font-bold text-center mb-16">What Our Patients Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />)}
                </div>
                <p className="italic text-lg mb-6 text-blue-50">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center font-bold">
                    {t.name[0]}
                  </div>
                  <span className="font-bold">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INSURANCE PARTNERS */}
      <div className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center font-bold text-gray-400 uppercase tracking-widest mb-10 text-xs">Empaneled with Leading Insurances</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
             <span className="text-2xl font-black text-gray-400 italic">RGHS</span>
             <span className="text-2xl font-black text-gray-400 italic">CHIRANJIVI</span>
             <span className="text-2xl font-black text-gray-400 italic">CGHS</span>
             <span className="text-2xl font-black text-gray-400 italic">BAJAJ ALLIANZ</span>
          </div>
        </div>
      </div>

      {/* POPUP CONTACT FORM */}
      {showPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-md relative overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="bg-blue-600 p-8 text-white text-center">
              <button onClick={() => setShowPopup(false)} className="absolute top-6 right-6 text-white/80 hover:text-white transition">
                <X className="h-6 w-6" />
              </button>
              <h3 className="text-2xl font-bold">Need Help?</h3>
              <p className="text-blue-100 mt-2">Book an instant appointment callback</p>
            </div>
            
            <form className="p-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                  <input type="text" placeholder="Your Name" className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                  <input type="tel" placeholder="Mobile Number" className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                </div>
              </div>
              <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-red-200 mt-4 uppercase tracking-wide">
                Get a Free Call Back
              </button>
              <p className="text-center text-[10px] text-gray-400 uppercase mt-4">Available 24/7 for Medical Emergencies</p>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default HospitalHome;