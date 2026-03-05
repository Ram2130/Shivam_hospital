import React, { useState } from 'react';
import { 
  X, Star, Activity, ArrowRight, Calendar, UserCheck, Stethoscope, Clock
} from 'lucide-react';

function Doctor() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  const doctors = [
    { 
      ico: "/image/abhisekh_pawar_.jpeg", // Update with correct image path
      name: "Dr. Abhishek Pawar",
      qualifications: "MBBS-General Medicine, MS-General Surgery",
      specialty: "General Surgeon",
      room: "105",
      floor: "1st",
      experience: "8 Years", 
      rating: 4.8,
      schedule: [
        { day: "Mon-Sat", status: "OPD: 9AM - 4PM" }
      ],
      about: "Dr. Abhishek Pawar is an expert and experienced General Surgeon with an experience of 8 years. He specializes in advanced surgical procedures, providing compassionate care for all patients to ensure complete recovery in a holistic environment."
    },
    { 
      ico: "/image/pankaj_inani.jpeg", // Assuming this is the image path for Dr. Pankaj
      name: "Dr. Pankaj Inani",
      qualifications: "MBBS-General Medicine, MS-Orthopaedics",
      specialty: "Orthopaedician",
      room: "201",
      floor: "2nd",
      experience: "8 Years", 
      rating: 4.9,
      schedule: [
        { day: "Mon-Sat", status: "OPD: 10AM - 5PM" }
      ],
      about: "Dr. Pankaj Inani is an expert and experienced Orthopaedician doctor with an experience of 8 years. He is fluent in English and provides compassionate care for all patients to ensure complete recovery. He strives to provide advanced medical care in a comfortable and holistic environment."
    },


    { 
      ico: "/image/Basu_Kanwar.jpeg", 
      name: "Dr. Basu Kanwar Rathore",
      qualifications: "MD (Pulmonary Medicine), MBBS",
      specialty: "Pulmonology & Respiratory Medicine",
      experience: "Resident Doctor Experience", 
      rating: 4.9,
      about: "Dr. Basu Kanwar Rathore is a specialist in Pulmonary Medicine with advanced training from Harvard Medical School in Respiratory Diseases. She has passed USMLE Steps 1 and 2 and has extensive experience in managing ICU and critical care patients, including those with TB meningitis, COPD, and asthma.",
      details: {
        education: [
          "MD, Pulmonary Medicine — SMS Medical College, Jaipur (2022–2025)",
          "MBBS — Sardar Patel Medical College, Bikaner (2015–2021)",
          "Advanced Management of Respiratory Diseases (Harvard Medical School)"
        ],
        clinical: ["Thoracoscopy", "USG-guided procedures", "Bronchoscopy", "ICU Critical Care"],
        certifications: ["GCP (Good Clinical Practice)", "ACLS, BLS, 2D ECHO, TMT", "BCBR (Basics in Biomedical Research)"]
      }
    },
   
     { 
      ico: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxAQEhMSExIQEBUVEBcWFRUWFRAPEBAXFRUXFhUSGBUYHSggGBomGxgVITEhJykrLi4uFx8zODMtOCgtLi0BCgoKDg0OGxAQGismICY3Ly0rLS0tKy0tKy0tLS0tLSstLS0tLS0tLy0tLzUtLS0tLS0tLSstLTctLS0tLS0tLf/AABEIAOEA4QMBIgACEQEDEQH/xAAcAAEAAgMBAQEAAAAAAAAAAAAABQYDBAcBAgj/xABJEAABAwICBQkDCAcFCQAAAAABAAIDBBESIQUGMUFRBxMiYXGBkaGxMlLRFDNCcoKywcIjJGJzkqLwCFNj4fEVJTREZIOjs9L/xAAaAQEAAgMBAAAAAAAAAAAAAAAABAUBAgMG/8QAJxEBAAICAQMDBQEBAQAAAAAAAAECAxEEEiExBSJBMjNRcZFhgRP/2gAMAwEAAhEDEQA/ALAiIr1QiIiAiIgIiICIiAiIgIo6r0zSxyc1JNEx1h0XOawi+zavrGW5tNxtFsw7hbiteqGZiY8t669UDS6x0tR0Wysxg+ybxvuMiMDrG632SuG9Yi8T4Zmsx2lvosEdQDty9FnW0S1ERFkEREBERAREQEREBERAREQEREBERAREQEREBamlpxHBM8mwbC91xkRZpOXWttUzlS0pzVKIQelO63WGMs5x8cI7yueS3TSZdMVeq8QqWndMQaRpRJIWx1UIAschM24Bw8duK2433FQOh9PVNIbxPIF82HpRu7W7u0WKjEVTN5md/K3jHWI6fhnragyyPkIAL3ueQNgxOJsPFS2hdbKumsA8ys9x93C3Udre7LqUEi1i0xO4ZmsTGph2bV7WSCtHROCQC7o3WxDrB+kOvxsrBBNbI7PRfn2nnfG4PY4sc03DhkQV13VDWEVsXSs2Vlg8bjweOo+R7lOwZ+rtPlX8jj9Hur4XBFhppLi3BZlNhDERFkEREBERAREQEREBERAREQEREBERAREQFxPXjSTqyteGXeGHmY2tBcXYTY2A2kuv5Lq+tGkfk1JNKDYtjIb9d3Rb5kHuVR5E9Btkllq3i/NWZHwxvF3O7Q3L7arvUM3RXSy9Pw9dtqI7V2uGZpKsf9iYflWlUUskeT2Pj+s1zPVfqxeOF8jn25qkjm/mq6nhx+X5ORfqCs1fopvnKWmf1mKMnxtdQdZybaKkufk5jJ3sklb5EkeS3jmU+YlpPEt8S/Pak9W9KGlqGS/RvZ44sPtD8e0BdTreRymN+aqZ4z+22OYeWFco07ot9JUS07zcxvLbgWDhta6264IPepGLPW8+2UfLhtWNWjs7rSvzG8H+gt1VjU2q52kp378AaeN2Es/KrOr3HO42oLV6ZmBERdGoiIgIiICIiAiIgIiICIiAiIgIiICIiCj8rVQW0sbAbY5xfrDWuNvEjwVi5HaQM0a1397NI89x5v8AIs2teq0VdTBri4SgOdCQbNDrZBw3g5DvUpqNTGLR9KxzSxwgGJpBa5pJJIIOw3K816jyK5JmKz4nX8el9OwWx1ibR5jadREVStBERAXD+WnR/N1rJQLCaAEni+M4D/LgXcFSuU3Vp1e2kDbAtqcLn2vzcb2EyO67YBlxspHGv0ZNy48inVTUK9ydO/Uo+qR/37q6A3WhT6vxUUEbIXPcy59stL8RNySQAOK3Kf2QvU8TJXJjia+HlOVjtjy2rbyyIiKUjiIiAiIgIiICIiAiIgIiICIiAiIgIiIJBgxc39X02+ikVFUOeW9rgR2HI/gpVeN5mKcee1Z/O/69jxMsZMFJj8a/giIoyQIiIC+JW3BHEL7XxKDY222yRlC6RP6Jrd5ky7hb8ViaLCyyVjbvHBgsO3a4+Povhes9NxTj49Yn57/15P1HLGTkWmPHj+CIinoIiIgIiICIiAiIgIiICIiAiIgIiICIiD6jeWm4NipLR05diBNze/4fBRa2dHmzx2H0UHn4K3w2nXeI8/runcDPamasb7TPj99kwi8BXq8k9WIiICiauucJXNacg0A78+Pn5KSnlwgnwVZpXElxOZOZ61a+lYK5L2m0biPj9qr1XPbHStazrfz+myURF6Z5wRERgREQEREBERAREQEREBERAREQEREBEXjnAbTZB6tN2mooqqnp74pJnGzR9Boa4l7urKw458Fg0zphlNDJMQSGDsuTk1vaTYKE5KtX5KyZ+lqq5Jc4QDMAusWufb3WjogdR4KHy8m6TSvmYTOJSOuMlvES6Xe2zw4r1sgO/u2HwQhfEkYdt/zXj+8PXxqWUkLDJUtHX2fFa76U7s/IrC5hG0ELWbS6VpWfl81cxIc7bZpIGzYNiq+hdLRVMYlidcbxscw72uHFW+kg5x1t2/sXONctWpNDTfLqNpNK5wE8WZbFiNgOppJ6J3HLYbG49JtakWtPiVN6xSuS1axPeFyhkxDrWRRGja9krGSxnE1wuPxB4EbO5Skcods8N69JW24eamNdpfaIi2YEREBERAREQEREBERAREQEReNxOdgYx0juDQTZYmYjvLL1Y5Jmjepyh1TnkzleIm+6Ok/4DxKsujtX6aCxawOd7zum7tF8h3WUa/KpXx3SKcW9vPZSqPRVVPm2PA3339Ed18z3BTdDqpE3OVzpTwzaz4nxVnnduUdpjSLKWCWof7MUTpD14QTYdZ2d6h35F7f4mU4tK+e7jnKnUHSGkaXQtNZjGSNMmEANEj24i4i2eCK52/ScNy6xFo+Omjihibhjjiaxg22DBYXO88SuX8hWjn1M9ZpSbpPe9zGnP25DzkxA3WBYB1OIXXa8ZA9a50n3OuSPaiqmPeO/4rWUitWaC2Y2eigc3iTv/wBKR+03hcuNf+d/+MC9ASy24IbZnb6KJh418lta1CXm5NMdd73L2GPCOvepGmoY5opGSND2SNLHNObXNIsQfFaSoWlOVWd0xodFUhq5WkgyOxOZcGzi1jbdEHLGXAdyu5rFKRWqlrab3m0onV/QrdF6Uk0VUF/MVPTopr7HG+Fh3EmxYf2mttbErdpTVmeG5A51vFvtDtbt8Lqmawapa1aRMUtR8nDonY4WtdTRvhcbHovYL7Wt2uOYC36flN0po6ZkOmaTC12yZjQ19t7hhJjlAyuGkWv3LNM1qMZOPS/f5b7Kgjbn27VsRzA/BXKWhpK6NszcLxI0OZKw2Lgdhvv71XNJarzR3LP0zerJ4+zv7lNx8msoOTjXp3jvDURabZnNNju2g7Qs8c4PUpMWiUZlREWwIiICIiAiIgIiINrRtGZpGs3bXHg0bT/XFdAo6djGgMa1g6gBfrPFQOrNHgjxna/PsaNnjmfBWCnOXeqvk5Oq2o8QteLi6a7nzLKiIoyS8c265T/aA0t8noGU4PSqZQDuPNxWe7+bmx3rq64Pykf7z1ipKH2o4uba9p9nP9PMeu8eEfZQdI5O9DfItHUsJFnc1jk445em4Hsvh+yFPVTbtPisxPDJfLxcEcQsx5YmNwilT+UGtmaGRAYY3glzhteQfYPADI9d+pXBRmslEyankDssLS9rvdLATf1HYSpKLSdT3cpA7l1bVuqllp43yiziNu94Gx54XGfnvXOdX6JtRURROya5xJ6w1pcW99rd66yABkMgMgNwHBYh0yz8MVXi5t+H2ubcR2hpIVE/s2QR/Jqt9hjNQ1pNs8IYC0X4XLl0rR0eJ2eYAN+/Jct5DQaLSGk9HOJu11233iGRzMXeJGFcsk922KOztaidadX4NI00lNM0Frxk6wxRP+jI07nD4jYVKk2WCSUnZl6rm6uP8iWkJaeWs0TOelTvc+MZ2GF+CUNv9EkscPrE711tcmnaINbI8P8AzNKS7t5h49YgV1lBpaQ0VDP7bAT7wyeO/wDAqnad0E6ms4OxsJte1nNO4Hzz6lflgr6Vs0bo3bHC3YdoPcbFdcWW1J/xwzYK3ie3dzulkuLcFnWk5ro3lrhYtcQR2ZFbqtqzuFSIiLZgREQEREBbFBTGWRrOJz6gMyfBa6seqlLk6U/Vb6u/DwK5Zr9FJl1w067xCwtaALDIAWHUs1OcysK+4TmFTrltIiIPCuC8lB+X6br689JreccwnaOefhj/APGHBdK5RNdKSgpqiN1RG2pdTvEUQJfJjcwiMlrc2i9szYKkf2dY4RS1RD4+edUDEzE3neaYwYXlu3Die8X6ig62iIgjJW2cR1qJ1nlw0k5/wy3+KzfxU1WDpdoVZ15ktSPHvPYP5g78qkxPZF17tKdqef1yHtf/AOp66guW6pm1ZB9c+bHBdSWYbZfKU0Szok8TbwUFU6BpabSH+0GxgSzDBJJiefohns3wjINOz6JVmpGYWNHV65rFpSl52Nzd+1vaNnw71GtO5dqxqH3ODf0WJY9ET87EAfab0Txy2HwWVYbKXVarNk01FX86QYYcPN4RYgsez2r5fOE7Fc1H02dRKeDQPT4KQQEREFL1zosErZBskGf1m/EW8Comlfcdiu+sdHzsDwB0m9Nva3aO8XHeqFSvse1WXGvuqq5VOm+/y3ERFLRhERAREQAFfaCn5qNjODc+s7SfG6qegKbnJm8G9I92zzsrmq/mX7xVYcOnabC+m7R2r5XoUJObigde9NuoNH1NU22OOLoXzAe8hjCRvAc4G3Up5RGtuhRX0dRSk4ediLQ45hrtrHEbwHBp7kHJ+S/k9pqynGkK8Oq5ah7ntD3PwgBxbjdY3e5xBOZtsyutPlL1SZoV0Gk9HF1OWzhr48TnMBcHOBFzfCbFrm3tYjZmvNTtfZNBNOjdJU87eacebcwBzg1zibWcQHsvchwO+25YdZNYJ9aJoqGhhkjgZIHyyvHs5FokfhNmtALrNvdxQds0ZWCeGGZosJYWSAcBI0OA81sr2nomwxRxMFmxRtY0fssaGjyC8Qatc3Ye0Kk8ocloI28Zr+DXfEK9Vjbt7Cud8o8nzDfrn7oH4rvSfa4zHvV3Vp1qqD96PPJdagZicBxP+q5BoN1qmA/47PNwC7Potl334D1y+KzM6hi8btCXREUd3QhPMVBH0ZRcdTv9b/xBby1NNx84wkbWZjs3/HuWShqOcYHb9h6jvQa2js5Jz+2B4XUgo/Q+YkdxkP8AXmpBAREQFzbS1LzMz2DIB12/VObfL0XSVUteKXOOUbwWO7s2/m8FI41tX1+UXl03Tf4Q7XXF16sFI7K3ArOrSFWIiLIIiAILRqpT2Y5/vOsOxv8AnfwU4sNFBzcbGe60Dv3nxusypst+q8yusVOmkQIiLm6N1ECINau0fBOA2aKKYDYJGMkA7nAr7pKSKFuCONkTfdY1rGjuAssyIC1HtsbLbWKduV+CDVlbcEdS5Zyhy3njbwhv/E93/wAhdVXJ+UOFzavPY6Jpb2Bzm+oK6Y5+Gkx7olX6F+GWM8JWHwcCu8aLZZpPE+Q/orgINs+C/Q1K2zGj9kX7d6zee2jXfbKsU77C3FZStR7rm65N3youogdATJH7P0m7h1hSijK15leIW7AbvPZu/reg+tBuHN2uL4iSN44KRVY1zoKptNK+gb+sYLMaDhOeRcy/0wL2G8+cByP6019Y2enrY5MdPh/SvYY3OxX/AEUgsOmNt94255kOjIiICjtYaXnaeQbSG4h2tz9LjvUiizWdTti1eqJhy+ldn2rcWvpCn5mZ7Pdebdm1vlZbAKuaTuFHManQiIt2Bb+g4Mc7BuBxH7OY87LQVi1Sg+ck7Gj1P5Vyz26aTLtgr1XiFiREVOuBERBuhECICIiAiIg1HtsbKgcq1NlTS8C+M99nN/MuiztuL8FUeUWDHQvP93LG/wATgP3lmvkc61Xoufq4I9oMoLutrOm4eDSu8LlnJPRYp5ZjsjiDR9aQ/Bp8V1Imy2v5GKd25YF643N14tBz/lU5QTormYoWskmk6bg6+FkQNicjfE43AO7CVatVyX08Uzo3RPlja9zHe3HiFww9efmvdKat0VVLFPPBHLJD825wJLc7gEbHAHMA3sVLIPF6vF8yyBoucukB3uIaPMhB9IiICIiCl6602GVr/fZn2tyPkW+Ciqd12jqyVs1yp8UGLex4PceifUeCp9I7aO9WfGtusKnk16ck/wCtlERSkcV10DDggZxIxH7WY8rKmRRlzg0bXOAHebLoLGgAAbALeChcy3aKp3Cr3mz1ERV6wFg0hPzcUj/dY494GXms6hdb5sNOW73ua3zxH0W1I6rRDTJbprMrLGbgHqX0sVIbsYf2G+gWVato8CIiMiIiAoHWqnxUlS3/AKd5H2RjHmFPLXr4MbHN4tI8QQgrPJhRc3Rh52yyOf3DoN+6T3qz1D9yx6OpRTwxxDZHG1nbhAF14SszO5HiIiwCIiAojWqUtp3EZHGy3aHgj0UuoLXN36v2yt9CfwXTFG7w55p1jlM00wkY142OaHDvF1kUNqjUY6do3scW917jyNu5TK1vXptMM47dVYkREWrdgr4Ocjez3mEd5GXnZc0pzZw8F1Jc20zDzc8reEhI7HdIeRCmcS3eYQebXxZlRfHOhFYbV7d0X89F+9b6hXpEUDmfVCx4X0yIiKEmiruunsQ/vT91EXbB9yHDk/astFB81H+7b90LOiLlPl2jwIiLDIiIgIiIMc+zvWsiICIiAiIgKA11+Yb++b91yIumH64cs/27MWpHzcn1h+KsiIts/wByWvG+3AiIuLuKga2f8VJ2M+41EUjjfWicz6P+otERT1Y//9k=", 
      name: "Dr Pritesh Agrawal",
      qualifications: "MBBS DNB Ortho D Ortho MNAMS FISS FESS (Spine Surgery)",
      specialty: "Orthopaedics & Joint Replacement",
      room: "311",
      floor: "3rd",
      experience: "10+ Years", 
      rating: 4.9,
      schedule: [
        { day: "Sun", status: "-" }, { day: "Mon", status: "OPD" }, { day: "Tue", status: "OPD" },
        { day: "Wed", status: "OT" }, { day: "Thu", status: "OPD" }, { day: "Fri", status: "OPD" }, { day: "Sat", status: "OT" }
      ],
      about: "He did his D. Ortho from BJMC Pune and DNB Ortho from Holy Spirit Hospital Mumbai where he got the privilege to work in Department of Spine surgery under team of Prof Dr. Shekhar Bhojraj and Dr. Abhay Nene. He did his fellowship in Spine surgery from AO Spine Centre in Ahmedabad."
    },
    { 
      ico: "data:image/jpeg;base64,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", 
      name: "डॉ. नरेंद्र सिंह राणावत", 
      qualifications: "MS General Surgery, FIAGES",
      specialty: "General Surgery", 
      room: "102",
      floor: "1st",
      experience: "15+ Years", 
      rating: 4.8,
      schedule: [
        { day: "Sun", status: "-" }, { day: "Mon", status: "OPD" }, { day: "Tue", status: "OT" },
        { day: "Wed", status: "OPD" }, { day: "Thu", status: "OT" }, { day: "Fri", status: "OPD" }, { day: "Sat", status: "OPD" }
      ],
      about: "A highly experienced General Surgeon with over 15 years of excellence in performing complex surgical procedures with a high success rate."
    },
    { ico:"data:image/jpeg;base64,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", name: "डॉ. नीलम वर्मा", specialty: "General Medicine", experience: "8+ Years", rating: 4.7 },
    { ico:"data:image/jpeg;base64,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", name: "डॉ. अनुपम भार्गव", specialty: "Urology", experience: "14+ Years", rating: 4.8 },
    { ico:"/image/Kailash.webp", name: "डॉ. जया माहेश्वरी", specialty: "ENT Specialist", experience: "11+ Years", rating: 4.9 }
  ];

  return (
    <section className="py-24 bg-white relative min-h-screen">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="border-l-4 border-blue-600 pl-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Meet Our Experts
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl">
            Dedicated professionals providing world-class medical care with compassion and expertise.
          </p>
        </div>
      </div> 
           
      {/* Doctor List (Card-less, Professional Layout) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-gray-100">
        {doctors.map((doctor, index) => (
          <div key={index} className="py-16 flex flex-col md:flex-row gap-12 group">
            
            {/* Large Doctor Image */}
            <div className="w-full md:w-1/3 lg:w-1/4 shrink-0">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-slate-100">
                <img 
                  src={doctor.ico} 
                  alt={doctor.name} 
                  className="w-full h-full object-cover object-top mix-blend-multiply group-hover:scale-105 transition-transform duration-700" 
                  onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600"; }} // Fallback image if path is broken
                />
              </div>
            </div>

            {/* Doctor Info */}
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{doctor.name}</h3>
                  <p className="text-xl text-blue-600 font-medium tracking-wide uppercase text-sm">
                    {doctor.specialty}
                  </p>
                </div>
                <div className="hidden md:flex items-center gap-1 bg-yellow-50 px-3 py-1.5 rounded-full border border-yellow-100">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="font-bold text-yellow-700 text-sm">{doctor.rating}</span>
                </div>
              </div>

              {doctor.qualifications && (
                <div className="mb-6 pb-6 border-b border-gray-100">
                  <div className="flex items-start gap-3">
                    <Stethoscope className="h-6 w-6 text-gray-400 shrink-0 mt-0.5" />
                    <p className="text-gray-700 font-medium text-lg leading-relaxed">
                      {doctor.qualifications}
                    </p>
                  </div>
                </div>
              )}

              <p className="text-gray-500 text-lg leading-relaxed max-w-4xl mb-8">
                {doctor.about || `Highly experienced specialist in ${doctor.specialty}, dedicated to providing advanced medical care.`}
              </p>
              
              <div className="mt-auto flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg">
                  <Activity className="h-5 w-5 text-blue-500" />
                  <span className="font-semibold text-slate-700">{doctor.experience} Exp.</span>
                </div>
                
                <button 
                  onClick={() => setSelectedDoctor(doctor)}
                  className="flex items-center gap-2 text-blue-600 font-bold hover:text-blue-800 transition-colors group/btn"
                >
                  View Full Profile 
                  <ArrowRight className="h-5 w-5 transform group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <button 
                  onClick={() => { setSelectedDoctor(doctor); setShowBookingModal(true); }}
                  className="ml-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-200"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --- DOCTOR DETAIL MODAL --- */}
      {selectedDoctor && (
        <div className="fixed inset-0 z-40 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col relative overflow-hidden">
            <button 
              onClick={() => setSelectedDoctor(null)}
              className="absolute top-6 right-6 z-10 bg-white/50 hover:bg-white text-slate-900 rounded-full p-2 transition shadow-sm"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="overflow-y-auto flex-grow flex flex-col">
              <div className="flex flex-col md:flex-row min-h-[400px]">
                <div className="bg-slate-100 md:w-1/3 flex justify-center items-end pt-10 px-4">
                  <img src={selectedDoctor.ico} alt={selectedDoctor.name} className="max-h-[350px] object-cover object-bottom mix-blend-multiply" />
                </div>

                <div className="bg-blue-900 md:w-2/3 p-8 lg:p-12 text-white flex flex-col justify-center">
                  <h1 className="text-3xl lg:text-4xl font-bold mb-2">{selectedDoctor.name}</h1>
                  <p className="text-blue-200 text-lg mb-8">{selectedDoctor.qualifications || selectedDoctor.specialty}</p>
                  
                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div>
                      <p className="text-blue-300 text-sm uppercase tracking-wider mb-1">Department</p>
                      <p className="font-semibold text-lg">{selectedDoctor.specialty}</p>
                    </div>
                    <div>
                      <p className="text-blue-300 text-sm uppercase tracking-wider mb-1">Location</p>
                      <p className="font-semibold text-lg">Room {selectedDoctor.room || "N/A"} • Floor {selectedDoctor.floor || "N/A"}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button onClick={() => setShowBookingModal(true)} className="bg-white text-blue-900 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                      Make Appointment
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white flex-grow p-8 lg:p-12 text-slate-800">
                <h2 className="text-2xl font-bold mb-4">About the Doctor</h2>
                <p className="text-lg text-slate-600 leading-relaxed max-w-4xl">{selectedDoctor.about}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- BOOKING MODAL --- */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full relative p-8 text-center">
            <button onClick={() => setShowBookingModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700">
              <X className="h-6 w-6" />
            </button>
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Book an Appointment</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              To book an appointment, please call our desk at <br/>
              <a href="tel:7073111911" className="text-2xl font-black text-blue-600 mt-2 block hover:underline">7073111911</a>
              <span className="block mt-2 text-sm">Available between 7:00 AM and 4:00 PM.</span>
            </p>
            <button onClick={() => setShowBookingModal(false)} className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3 rounded-xl transition-colors">
              Close
            </button>
          </div>
        </div>
      )}
      
    </section>
  )
}

export default Doctor;