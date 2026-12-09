import React from 'react';
import { ArrowRight } from 'lucide-react'; 
import { Link } from 'react-router-dom';

const Projects = () => {
  const featuredProjects = [
    {
      title: "SafeGuard AI: Edge-Powered Fall Detection",
      description: "Designed a real-time fall detection system processing LSM6DSOX sensor data via Edge AI, integrated with the Twilio API to automate emergency response protocols.",
      tech: ["Edge AI", "Machine Learning", "IoT Sensors", "Twilio API"],
      link: "/project/safeguard-ai"
    },
    {
      title: "ROS2 Autonomous Drone Navigation",
      description: "Engineered an autonomous navigation system for drones using ROS2 and Gazebo, implementing advanced path-planning and obstacle avoidance algorithms.",
      tech: ["ROS2", "Gazebo", "C++", "Sensor Fusion"],
      link: "/project/drone-nav"
    },
    {
      title: "Wagon Tracking & Material Volume Estimation",
      description: "Developed a computer vision pipeline to detect and track moving wagons in video feeds, utilizing the MiDaS model for monocular depth estimation to calculate the internal volume of crushed sand.",
      tech: ["PyTorch", "OpenCV", "MiDaS (DPT-Hybrid)", "Depth Estimation", "Computer Vision"],
      link: "/project/wagon-tracking"
    },
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="flex flex-col items-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full border border-gray-200 text-xs font-bold text-blue-600 tracking-wider uppercase mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight text-center">
            Featured Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <div 
              key={index} 
              className="group relative flex flex-col bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, techIndex) => (
                    <span 
                      key={techIndex} 
                      className="px-3 py-1 bg-gray-50 text-xs font-medium text-slate-500 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* UPDATED FOOTER: Only shows the Details button aligned to the right */}
              <div className="flex items-center justify-end pt-6 border-t border-gray-100">
                <Link 
                  to={project.link} 
                  className="text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-2 text-sm font-bold group"
                >
                  View Project Details
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              
            </div>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="flex justify-center mt-4">
          <Link 
            to="/projects" 
            className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-bold text-blue-600 bg-blue-50 transition-all rounded-full hover:bg-blue-100 group"
          >
            View All Projects
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Projects;