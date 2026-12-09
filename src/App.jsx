import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import AllProjects from './pages/AllProjects';
import Engagements from './pages/Engagements';

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div className="antialiased selection:bg-blue-100 selection:text-blue-900">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* THE NEW DYNAMIC ROUTE */}
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/projects" element={<AllProjects />} />
          <Route path="/engagements" element={<Engagements />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;