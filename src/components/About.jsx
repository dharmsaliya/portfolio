import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white border-t border-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Small Section Label */}
        <div className="flex justify-center md:justify-start mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-slate-500 tracking-wider uppercase">
            About Me
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Left Side: Massive Statement */}
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Driven to build systems that blend <span className="text-blue-600">algorithm</span> with physical <span className="text-blue-600">autonomy.</span>
            </h2>
          </div>

          {/* Right Side: Context & Education */}
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
            <p>
              I am currently pursuing my B.Tech in Computer Science Engineering (AI & ML) at Adani University. My core focus lies at the intersection of complex neural architectures and autonomous robotics.
            </p>
            <p>
              Whether I am developing spatio-temporal graph neural networks for computer vision or designing advanced path-planning algorithms for physical drones, my goal remains the same: transforming rigorous algorithmic research into robust, real-world solutions.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;