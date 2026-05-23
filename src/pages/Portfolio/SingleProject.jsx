import React from 'react';
import SectionTop from '../../components/SectionTop';
import ContactSection from '../../components/ContactSection';
import PartnerLogo from '../../components/PartnerLogo';

const SingleProject = () => {
  return (
    <>
      <SectionTop title="Single Project Details" />

      {/* START PORTFOLIO SINGLE PROJECT */}
      <section className="single_project_area section-padding">
        <div className="container">
          <div className="row project_dec">
            <div className="col-lg-6 col-sm-12 col-xs-12">
              <div style={{ padding: '40px 20px', background: '#f9f9f9', borderRadius: '8px', minHeight: '300px' }}>
                <h3 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '15px' }}>Project Overview</h3>
                <p style={{ color: '#666', lineHeight: '1.8' }}>
                  A detailed view of the digital solutions implemented for our client, showcasing modern design principles, optimized interfaces, and robust functionalities built to deliver outstanding results.
                </p>
              </div>
            </div>
            <div className="col-lg-6 col-sm-12 col-xs-12">
              <div className="project_details">
                <div className="about_project">
                  <h4>About Project</h4>
                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet.</p>
                </div>
                <div className="about_project_details">
                  <ul>
                    <li><b>Client: </b>Google, Inc</li>
                    <li><b>Date: </b>01 Sep, 2026</li>
                    <li><b>Category: </b>Web Design</li>
                    <li><b>Project Url: </b>www.google.com</li>
                  </ul>
                </div>
                <a className="btn_one" href="#">See Live Project</a>
              </div>
            </div>
          </div>
          <div className="row project_dec" style={{ marginTop: '50px' }}>
            <div className="col-lg-6 col-sm-12 col-xs-12">
              <div style={{ padding: '40px 20px', background: '#f9f9f9', borderRadius: '8px', minHeight: '300px' }}>
                <h3 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '15px' }}>Campaign Strategy</h3>
                <p style={{ color: '#666', lineHeight: '1.8' }}>
                  Our structured execution roadmap focused on maximizing brand exposure, enhancing user engagement metrics, and establishing a cohesive visual identity across all platforms.
                </p>
              </div>
            </div>
            <div className="col-lg-6 col-sm-12 col-xs-12">
              <div className="project_details">
                <div className="about_project">
                  <h4>About Project</h4>
                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet.</p>
                </div>
                <div className="about_project_details">
                  <ul>
                    <li><b>Client: </b>Google, Inc</li>
                    <li><b>Date: </b>02 Sep, 2026</li>
                    <li><b>Category: </b>Web Design</li>
                    <li><b>Project Url: </b>www.google.com</li>
                  </ul>
                </div>
                <a className="btn_one" href="#">See Live Project</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection title="Get in touch." />
      <PartnerLogo />
    </>
  );
};

export default SingleProject;
