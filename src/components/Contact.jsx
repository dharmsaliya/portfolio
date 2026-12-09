import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden flex flex-col items-center text-center bg-white">
      {/* Changed to a subtle blue background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-3xl -z-10" />

      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
          Ready to Collaborate?
        </h2>
        <p className="text-lg text-slate-500 mb-10">
          Interested in AI research, autonomous systems, or technical collaboration? Let's connect and build something impactful.
        </p>
        
        {/* Changed button to solid blue-600 */}
        <a 
          href="mailto:dharmsaliya.cse23@adaniuni.ac.in" 
          className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white transition-all duration-200 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg hover:-translate-y-1"
        >
          Send me an Email
        </a>
      </div>
    </section>
  );
};

export default Contact;