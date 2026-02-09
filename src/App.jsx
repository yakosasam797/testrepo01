import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import GridFrame from './components/layout/GridFrame';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import ProjectCategory from './pages/ProjectCategory';
import Clientele from './pages/Clientele';
import Careers from './pages/Careers';
import Contact from './pages/Contact';

// Placeholders for other pages if not yet created (but I will create them now)
// const Clientele = () => <div className="p-24"><h1 className="text-4xl font-bold">Clientele</h1></div>;
// const Careers = () => <div className="p-24"><h1 className="text-4xl font-bold">Careers</h1></div>;
// const Contact = () => <div className="p-24"><h1 className="text-4xl font-bold">Contact Us</h1></div>;

const Layout = () => {
  return (
    <GridFrame>
      <Navbar />
      <main className="pt-[76px] min-h-screen">
        <Outlet />
      </main>
      <Footer />
    </GridFrame>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:categoryId" element={<ProjectCategory />} />
          <Route path="clientele" element={<Clientele />} />
          <Route path="careers" element={<Careers />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
