import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
// 1. REMOVED 'Github' from this line!
import { ArrowLeft, ExternalLink } from 'lucide-react'; 
import { projectsData } from '../data/projectsData';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projectsData[id];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-slate-900">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <button onClick={() => navigate(-1)} className="text-blue-600 hover:underline">
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 pb-24">
      
      <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Dharm Saliya<span className="text-blue-600">.</span>
          </span>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 pt-16">
        
        <div className="mb-16 border-b border-gray-100 pb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
            {project.title}
          </h1>
          
          <div className="flex flex-wrap gap-3 mb-8">
            {project.tech.map((tech, i) => (
              <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-md uppercase tracking-wider">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors shadow-sm">
                {/* 2. REPLACED with your working raw SVG code */}
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
                  <path d="M9 18c-4.51 2-5-2-7-2"/>
                </svg>
                View Repository
              </a>
            )}

            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors shadow-sm">
                Live Demo
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            )}

          </div>
        </div>

        <div className="space-y-12 text-lg text-slate-600 leading-relaxed">
          {project.sections.map((section, index) => (
            <section key={index}>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">{section.heading}</h2>
              <p>{section.content}</p>
            </section>
          ))}
        </div>

      </main>
    </div>
  );
};

export default ProjectDetail;