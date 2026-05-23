import React from 'react';
import { Link } from 'react-router-dom';
import assets from '../data/staticAssets.json';

const Navbar = () => {
  return (
    <>
      {/* START NAVBAR */}
      <div className="site-mobile-menu site-navbar-target">
        <div className="site-mobile-menu-header">
          <div className="site-mobile-menu-close mt-3">
            <span className="icon-close2 js-menu-toggle"></span>
          </div>
        </div>
        <div className="site-mobile-menu-body"></div>
      </div>

      <div className="sticky-wrapper">
        <header className="site-navbar js-sticky-header site-navbar-target" role="banner">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-6 col-xl-2">
                <h1 className="mb-0 site-logo"><Link to="/"><img src={assets.logo} alt="" /></Link></h1>
              </div>
              <div className="col-12 col-md-10 d-none d-xl-block">
                <nav className="site-navigation position-relative text-right" role="navigation">
                  <ul className="site-menu main-menu js-clone-nav mr-auto d-none d-lg-block">
                    <li><Link to="/" className="nav-link">Home</Link></li>
                    <li><Link className="nav-link" to="/about">About</Link></li>
                    <li className="has-children">
                      <Link to="/service" className="nav-link">Services</Link>
                      <ul className="dropdown">
                        <li><Link to="/single-service" className="nav-link">Email Marketing</Link></li>
                        <li><Link to="/single-service" className="nav-link">Offline SEO</Link></li>
                        <li><Link to="/single-service" className="nav-link">Social media marketing</Link></li>
                        <li><Link to="/single-service" className="nav-link">Lead Generation</Link></li>
                        <li><Link to="/single-service" className="nav-link">Web Design</Link></li>
                        <li><Link to="/single-service" className="nav-link">Search Engine optimization</Link></li>
                      </ul>
                    </li>
                    <li><Link className="nav-link" to="/casestudy">Case Study</Link></li>
                    <li className="has-children">
                      <Link to="/portfolio" className="nav-link">Portfolio</Link>
                      <ul className="dropdown">
                        <li><Link to="/portfolio-gallery" className="nav-link">Portfolio Gallery</Link></li>
                        <li><Link to="/portfolio" className="nav-link">Portfolio Project</Link></li>
                        <li><Link to="/single-project" className="nav-link">Single Project</Link></li>
                      </ul>
                    </li>
                    <li><Link className="nav-link" to="/team">Team</Link></li>
                    <li><Link className="nav-link" to="/pricing">Pricing</Link></li>
                    <li><Link className="nav-link" to="/faq">FAQ</Link></li>
                    <li className="has-children">
                      <Link to="/blog" className="nav-link">Blog</Link>
                      <ul className="dropdown">
                        <li><Link to="/blog" className="nav-link">Blog No Sidebar</Link></li>
                        <li><Link to="/blog-sidebar" className="nav-link">Blog With Sidebar</Link></li>
                        <li><Link to="/blog-single" className="nav-link">Single Blog</Link></li>
                      </ul>
                    </li>
                    <li><Link className="nav-link" to="/contact">Contact</Link></li>
                  </ul>
                </nav>
              </div>
              <div className="col-6 d-inline-block d-xl-none ml-md-0 py-3" style={{ position: 'relative', top: '3px' }}>
                <a href="#" className="site-menu-toggle js-menu-toggle float-right"><span className="icon-menu h3"></span></a>
              </div>
            </div>
          </div>
        </header>
      </div>
      {/* END NAVBAR */}
    </>
  );
};

export default Navbar;
