import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-slate-500 font-medium">
          © {new Date().getFullYear()} Dharm Saliya. All rights reserved.
        </p>
        
        <div className="flex gap-6">
          {/* Changed hover colors to blue-600 */}
          <a target="_blank" href="https://github.com/dharmsaliya" className="text-sm text-slate-500 hover:text-blue-600 transition-colors font-medium">GitHub</a>
          <a target="_blank" href="https://www.linkedin.com/in/dharm-saliya-460166292/" className="text-sm text-slate-500 hover:text-blue-600 transition-colors font-medium">LinkedIn</a>
          <a target="_blank" href="mailto:dharmsaliya.cse23@adaniuni.ac.in" className="text-sm text-slate-500 hover:text-blue-600 transition-colors font-medium">Email</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;