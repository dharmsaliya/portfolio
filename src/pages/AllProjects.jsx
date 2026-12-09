import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const AllProjects = () => {
  
  // THIS FIXES THE "OPENING AT THE BOTTOM" ISSUE
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const allProjects = [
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
      title: "Genetic Algorithm Optimization & Feature Selection",
      description: "Researched and implemented a custom Genetic Algorithm integrated with Correlation-based Feature Selection (CFS). Engineered advanced mechanisms including fitness sharing, tournament selection, and adaptive mutation to prevent local optima during model optimization.",
      tech: ["Genetic Algorithms", "Machine Learning", "Feature Selection", "Optimization Methods"],
      link: "/project/genetic-algorithm"
    },
    {
      title: "Wagon Tracking & Material Volume Estimation",
      description: "Developed a computer vision pipeline to detect and track moving wagons in video feeds, utilizing the MiDaS model for monocular depth estimation to calculate the internal volume of crushed sand.",
      tech: ["PyTorch", "OpenCV", "MiDaS (DPT-Hybrid)", "Depth Estimation", "Computer Vision"],
      link: "/project/wagon-tracking"
    },
    {
      title: "Intrusion Detection via Liquid Neural Networks",
      description: "Researched and implemented continuous-time recurrent neural networks (LNNs) to detect anomalies in highly dynamic, real-time data streams.",
      tech: ["Python", "Deep Learning", "Time-Series Analysis"],
      link: "/project/lnn-intrusion"
    },
    {
      title: "Queue Monitoring & Wait Time Prediction",
      description: "Built a machine learning regression model to predict customer wait times in high-traffic environments, engineering specific temporal and service-related features to enhance prediction reliability.",
      tech: ["Machine Learning", "Regression Models", "Feature Engineering", "Node.js", "EJS"],
      link: "/project/queue-monitoring"
    },
    {
      title: "FOODOO: Cafe Point of Sale System",
      description: "Developed a full-stack point-of-sale web application for a hackathon to streamline restaurant operations, featuring comprehensive order management, real-time kitchen displays, and payment processing.",
      tech: ["React", "Node.js", "Express", "PostgreSQL"],
      link: "/project/foodoo-pos"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-900 pb-24">
      
      <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
          
          <Link to="/#projects" className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>

          <span className="text-xl font-bold tracking-tight text-slate-900">
            Dharm Saliya<span className="text-blue-600">.</span>
          </span>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 lg:px-8 pt-16">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            All Projects
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            A complete archive of my technical work spanning deep learning architectures, autonomous robotics, and full-stack software systems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {allProjects.map((project, index) => (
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
      </main>
    </div>
  );
};

export default AllProjects;