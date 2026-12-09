import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Highlights from '../components/Highlights';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import FeaturedMoments from '../components/FeaturedMoments';

const Home = () => {
  const location = useLocation();

  // THIS CATCHES THE URL HASH AND SCROLLS TO THE RIGHT SECTION
  useEffect(() => {
    if (location.hash) {
      // Find the element with the matching ID (e.g., "projects")
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        // Adding a slight delay ensures the page is fully loaded before trying to scroll
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      // If there is no hash (just "/"), make sure we start at the very top
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Highlights />
        <Skills />
        <Projects />
        <Experience />
        <FeaturedMoments />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;