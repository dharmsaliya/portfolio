// import React, { useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { ArrowLeft } from 'lucide-react';

// const Engagements = () => {
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const galleryImages = [
//     "/images/qualcomm.jpg",
//     "/images/demo.jpg",
//     "/images/q1.jpg",
//     "/images/q2.jpg",
//     "/images/q3.jpeg",
//     "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1200", 
//     "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200", 
//     "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&q=80&w=1200"  
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 font-sans text-slate-900 pb-24">
      
//       <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
//         <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
//           <Link to="/#moments" className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
//             <ArrowLeft className="w-4 h-4" />
//             Back to Home
//           </Link>
//           <span className="text-xl font-bold tracking-tight text-slate-900">
//             Dharm Saliya<span className="text-blue-600">.</span>
//           </span>
//         </div>
//       </nav>

//       <main className="max-w-7xl mx-auto px-6 lg:px-8 pt-16">
        
//         <div className="mb-16 border-l-4 border-blue-600 pl-6">
//           <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
//             Professional Engagements
//           </h1>
//           <p className="text-lg text-slate-600 max-w-2xl font-medium">
//             A visual archive of summits, hackathons, and hardware exhibitions.
//           </p>
//         </div>

//         {/* 
//           CHANGES MADE HERE:
//           1. columns-1 md:columns-2 lg:columns-3 (Limits to 3 columns max to increase image size)
//           2. gap-8 space-y-8 (Increases breathing room between the larger images)
//         */}
//         <div className="columns-1 md:columns-2 gap-8 space-y-8">
//           {galleryImages.map((src, index) => (
//             <div 
//               key={index} 
//               /* 
//                 CHANGES MADE HERE:
//                 1. rounded-md (Replaced rounded-2xl for sharper corners)
//               */
//               className="break-inside-avoid relative overflow-hidden rounded-md group cursor-pointer bg-slate-200 shadow-md hover:shadow-2xl transition-all duration-300"
//             >
//               <img 
//                 src={src} 
//                 alt={`Engagement moment ${index + 1}`}
//                 className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
//                 onError={(e) => { e.target.src = 'https://via.placeholder.com/800x1000?text=Missing+Image' }}
//               />
//               <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/10 transition-colors duration-300" />
//             </div>
//           ))}
//         </div>

//       </main>
//     </div>
//   );
// };

// export default Engagements;

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

// 1. Automatically grab all images from the specific folder
// The { eager: true } tells Vite to load the file paths immediately
const imageModules = import.meta.glob('../assets/engagements/*.{png,jpg,jpeg,webp}', { eager: true });

// 2. Convert that object into a simple array of image URLs
const galleryImages = Object.values(imageModules).map((module) => module.default);

const Engagements = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-900 pb-24">
      
      <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/#moments" className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Dharm Saliya<span className="text-blue-600">.</span>
          </span>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 lg:px-8 pt-16">
        
        <div className="mb-16 border-l-4 border-blue-600 pl-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Professional Engagements
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl font-medium">
            A visual archive of summits, hackathons, and hardware exhibitions.
          </p>
        </div>

        {/* If the folder is empty, show a fallback message */}
        {galleryImages.length === 0 ? (
          <p className="text-slate-500 italic">Add photos to src/assets/engagements to see them here.</p>
        ) : (
          <div className="columns-1 md:columns-2 gap-8 space-y-8">
            {galleryImages.map((src, index) => (
              <div 
                key={index} 
                className="break-inside-avoid relative overflow-hidden rounded-md group cursor-pointer bg-slate-200 shadow-md hover:shadow-2xl transition-all duration-300"
              >
                <img 
                  src={src} 
                  alt={`Engagement moment ${index + 1}`}
                  className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/10 transition-colors duration-300" />
              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
};

export default Engagements;