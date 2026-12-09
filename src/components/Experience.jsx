import React from 'react';

const Experience = () => {
  const experiences = [
    {
      date: "Feb 2026",
      title: "Exhibitor - AI for All Impact Summit",
      organization: "Qualcomm Booth Exhibition",
      description: "Selected to exhibit SafeGuard AI, demonstrating the integration of advanced neural models with edge hardware for real-world impact.",
    },
    {
      date: "Jan 2026",
      title: "Chair - Drobotics Conclave 2026",
      organization: "Adani University",
      description: "Spearheaded the organization and execution of a national-level robotics summit, bringing together technical dignitaries and facilitating advanced robotics competitions.",
    },
    {
      date: "Jan 2025 - Present",
      title: "Vice President",
      organization: "Adani University Robotics Club",
      description: "Leading technical initiatives and workshops to bridge the gap between software algorithms and physical robotic systems.",
    },
    
  ];

  return (
    <section id="experience" className="py-24 bg-gray-50/50 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">

        <div className="flex flex-col items-center mb-16">
          {/* Changed badge to blue-600 */}
          <span className="inline-block px-4 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-slate-500 tracking-wider uppercase mb-4 bg-white">
            Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight text-center">
            Experience & Leadership
          </h2>
        </div>

        <div className="relative border-l border-gray-200 ml-3 md:ml-6">
          {experiences.map((exp, index) => (
            <div key={index} className="mb-12 ml-8 md:ml-12 relative group">
              {/* Changed timeline dot hover to blue-600 */}
              <span className="absolute flex items-center justify-center w-6 h-6 bg-white rounded-full -left-[44px] md:-left-[60px] ring-4 ring-gray-50 border border-gray-200 group-hover:border-blue-600 group-hover:bg-blue-50 transition-colors"></span>

              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-2">
                <h3 className="text-xl font-bold text-slate-900">{exp.title}</h3>
                {/* Changed date pill to blue-600 text and blue-50 background */}
                <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full w-fit">
                  {exp.date}
                </span>
              </div>

              <h4 className="text-md font-medium text-slate-600 mb-3">{exp.organization}</h4>
              <p className="text-slate-500 text-sm leading-relaxed max-w-2xl">
                {exp.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;