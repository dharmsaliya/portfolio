import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-20">

        {/* Left Side: Clean, direct typography */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-4">
            Hi, I'm <span className="text-blue-600">Dharm Saliya</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-medium text-slate-600 mb-6">
            AI & Machine Learning Engineer
          </h2>
          <p className="text-slate-500 text-lg mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
            I specialize in bridging the gap between deep learning algorithms and autonomous robotics, building robust intelligent systems for real-world applications.
          </p>

          {/* Simple, standard CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <a 
              href="#projects" 
              className="px-8 py-3.5 bg-slate-900 text-white text-sm font-semibold rounded-full hover:bg-slate-800 transition-colors w-full sm:w-auto"
            >
              View My Work
            </a>
            <a 
              href="#contact" 
              className="px-8 py-3.5 bg-white border border-slate-300 text-slate-700 text-sm font-semibold rounded-full hover:border-slate-400 hover:bg-gray-50 transition-colors w-full sm:w-auto"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Side: Circular Professional Photo */}
        <div className="flex-shrink-0">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-gray-50 shadow-lg bg-gray-100">
            {/* 
              Make sure to add your actual photo to the public/images folder
              and name it 'profile.jpg', or change the src path below.
            */}
            <img
              src={`${import.meta.env.BASE_URL}images/profile.jpg`}
              alt="Dharm Saliya"
              className="w-full h-full object-cover"
              onError={(e) => { 
                // This acts as a fallback placeholder until you add your real image
                e.target.src = 'https://via.placeholder.com/400x400?text=Your+Photo' 
              }}
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;