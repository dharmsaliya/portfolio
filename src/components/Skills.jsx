import React from 'react';

const Skills = () => {
  const skillCategories = [
    // {
    //   title: "AI & Deep Learning",
    //   skills: ["PyTorch", "TensorFlow", "Computer Vision", "YOLO", "LLMs", "Scikit-Learn"]
    // },
    // {
    //   title: "Robotics & Autonomy",
    //   skills: ["ROS2", "Gazebo", "Drone Navigation", "Sensor Fusion", "PID Control"]
    // },
    // {
    //   title: "Core Engineering",
    //   skills: ["Python", "C++", "React", "Node.js", "PostgreSQL", "Linux"]
    // }

    {
      title: "AI & Deep Learning",
      skills: ["PyTorch", "Tensorflow", "Computer Vision", "YOLO", "Graph Neural Networks", "Machine Learning", "Scikit-Learn", "Genetic Algorithms", "Depth Estimation"]
    },
    {
      title: "Robotics & Autonomy",
      skills: ["Edge AI", "IoT Sensors", "ROS2", "Gazebo", "Drone Navigation", "Sensor Fusion", "PID Control"]
    },
    {
      title: "Core Engineering",
      skills: ["Python", "JavaScript", "C", "React", "Node.js", "PostgreSQL", "Linux", "Git/GitHub", "LaTeX"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="flex flex-col items-center mb-16">
          {/* Changed badge text to blue-600 */}
          <span className="inline-block px-4 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-slate-500 tracking-wider uppercase mb-4 bg-white">
            Capabilities
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight text-center">
            Technical Arsenal
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {skillCategories.map((category, index) => (
            <div key={index} className="flex flex-col">
              <h3 className="text-lg font-bold text-slate-900 mb-6 border-b border-gray-200 pb-2">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex} 
                    /* Changed hover border and text to blue-600 */
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-slate-600 shadow-sm hover:border-blue-600 hover:text-blue-600 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;