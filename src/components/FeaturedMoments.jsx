import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const FeaturedMoments = () => {
  const moments = [
    {
      title: "Qualcomm Booth Exhibition",
      event: "AI for All Impact Summit",
      description: "Demonstrating SafeGuard AI and edge hardware integration to industry leaders.",
      image: `${import.meta.env.BASE_URL}images/qualcomm.jpg`
    },
    {
      title: "Chair & Organizer",
      event: "Drobotics Conclave 2026",
      description: "Spearheading a national-level robotics summit and bridging academia with industry.",
      image: `${import.meta.env.BASE_URL}images/drobotics.jpeg`
    },
    {
      title: "Autonomous Drone Navigation",
      event: "e-Yantra Robotics Competition (Top 10 Nationwide)",
      description: "Secured a top 10 national ranking by designing an autonomous ROS2 drone navigation pipeline for indoor environments, implementing sensor fusion for precise localization and validating system stability through real-hardware flight tests.",
      image: `${import.meta.env.BASE_URL}images/eyantraa.jpg`
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? moments.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === moments.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section id="moments" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        
        <div className="flex flex-col items-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full border border-gray-200 text-xs font-bold text-blue-600 tracking-wider uppercase mb-4 bg-white">
            Visual Proof
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight text-center">
            Featured Engagements
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl bg-slate-900 group">
          
          {/* Images & Overlays mapping */}
          <div 
            className="flex transition-transform duration-500 ease-out h-full"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {moments.map((moment, index) => (
              <div key={index} className="w-full h-full flex-shrink-0 relative">
                <img 
                  src={moment.image} 
                  alt={moment.title} 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/1200x600?text=Event+Photo' }}
                />
                
                {/* Dark Gradient Overlay to match your reference image */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-transparent"></div>
                
                {/* Text Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-center px-12 md:px-24">
                  <span className="text-blue-400 font-bold tracking-widest text-sm uppercase mb-2">
                    {moment.event}
                  </span>
                  <h3 className="text-3xl md:text-5xl font-extrabold text-white mb-4 max-w-2xl leading-tight">
                    {moment.title}
                  </h3>
                  <p className="text-lg text-gray-300 max-w-xl">
                    {moment.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Left Arrow */}
          <button 
            onClick={prevSlide}
            className="absolute top-1/2 left-4 md:left-6 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* Right Arrow */}
          <button 
            onClick={nextSlide}
            className="absolute top-1/2 right-4 md:right-6 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
            aria-label="Next slide"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Dot Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3">
            {moments.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentIndex === index ? 'bg-blue-500 w-8' : 'bg-white/50 hover:bg-white'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Route to the full gallery page */}
        <div className="flex justify-center mt-12">
          <Link 
            to="/engagements" 
            className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-bold text-blue-600 bg-white border border-blue-100 transition-all rounded-full hover:bg-blue-50 hover:border-blue-200 shadow-sm group"
          >
            View Full Gallery
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedMoments;