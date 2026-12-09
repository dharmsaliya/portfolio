import React from 'react';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Name */}
          <div className="flex-shrink-0 cursor-pointer">
            <span className="text-2xl font-bold tracking-tighter text-slate-900">
              Dharm Saliya<span className="text-purple-500">.</span>
            </span>
          </div>

          {/* Right-aligned Links and Resume Button */}
          <div className="hidden md:flex items-center space-x-10">
            
            {/* Links */}
            <div className="flex items-center space-x-8">
              {['Home', 'Projects', 'Experience', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Changed Button (Solid Slate to match Hero, original padding/size kept) */}
            <a
              href="/resume/Dharm_Saliya_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-white transition-all duration-200 rounded-full bg-slate-900 hover:bg-slate-800 shadow-md"
            >
              Resume
            </a>
            
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;