import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Service from './pages/Service/Service';
import SingleService from './pages/Service/SingleService';
import Blog from './pages/Blog/Blog';
import BlogSidebar from './pages/Blog/BlogSidebar';
import BlogSingle from './pages/Blog/BlogSingle';
import Portfolio from './pages/Portfolio/Portfolio';
import PortfolioGallery from './pages/Portfolio/PortfolioGallery';
import SingleProject from './pages/Portfolio/SingleProject';
import CaseStudy from './pages/CaseStudy/CaseStudy';
import Contact from './pages/Contact/Contact';
import Faq from './pages/Faq/Faq';
import Pricing from './pages/Pricing/Pricing';
import Team from './pages/Team/Team';
import NotFound from './pages/NotFound/NotFound';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Preloader />
      <Navbar />
      <Routes>
        {/* Core Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/projects" element={<Portfolio />} />
        <Route path="/casestudy" element={<CaseStudy />} />
        <Route path="/contact" element={<Contact />} />

        {/* Sub Routes */}
        <Route path="/single-service" element={<SingleService />} />
        <Route path="/blog-sidebar" element={<BlogSidebar />} />
        <Route path="/blog-single" element={<BlogSingle />} />
        <Route path="/portfolio-gallery" element={<PortfolioGallery />} />
        <Route path="/single-project" element={<SingleProject />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/team" element={<Team />} />

        {/* Fallback 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
