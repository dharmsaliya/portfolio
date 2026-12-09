import React from 'react';

const Highlights = () => {
  const stats = [
    {
      value: "9.46",
      label: "Current CGPA",
      description: "Maintaining high academic standing in AI & ML coursework"
    },
    {
      value: "7+",
      label: "Technical Projects",
      description: "Spanning Deep Learning, Computer Vision, and Autonomous Systems"
    },
    {
      value: "3+",
      label: "National Hackathons",
      description: "Proven ability to build and deploy solutions under pressure"
    },
  ];

  return (
    <section className="py-16 bg-white pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white rounded-3xl p-10 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center group"
            >
              {/* Changed text color to blue-600 to match the theme */}
              <h3 className="text-5xl lg:text-6xl font-extrabold tracking-tight text-blue-600 mb-4 group-hover:scale-105 transition-transform duration-300">
                {stat.value}
              </h3>
              
              <p className="text-lg font-semibold text-slate-800 mb-2">
                {stat.label}
              </p>
              
              <p className="text-sm text-slate-500">
                {stat.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Highlights;