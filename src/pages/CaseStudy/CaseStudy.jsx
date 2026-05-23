import React from 'react';
import assets from '../../data/staticAssets.json';
import SectionTop from '../../components/SectionTop';
import TestimonialSection from '../../components/TestimonialSection';
import ContactSection from '../../components/ContactSection';
import PartnerLogo from '../../components/PartnerLogo';

const CaseStudy = () => {
  return (
    <>
      <SectionTop title="Our Case Study" />
      <section className="case_content_top_area section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-sm-12 col-xs-12">
              <div className="case_content_top">
                <h2>Awesome casestudy to learn more and how to start your business</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin nec eros ut libero laoreet sollicitudin.</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin nec eros ut libero laoreet sollicitudin.</p>
              </div>
            </div>
            <div className="col-lg-6 col-sm-12 col-xs-12">
              <div className="case_content_top_img">
                <img src={assets.images.homeOffice} className="img-fluid" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="case_content_area section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>We are here for all of your service needs</h2>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>
          <div className="row">
            <div className="col-lg-10 offset-lg-1 col-sm-12 col-xs-12">
              <div className="row">
                <div className="col-lg-6 col-sm-12 col-xs-12">
                  <div className="case_content">
                    <h2>Challenge</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin nec eros ut libero laoreet sollicitudin.</p>
                  </div>
                </div>
                <div className="col-lg-6 col-sm-12 col-xs-12">
                  <div className="case_content">
                    <h2>Solution</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin nec eros ut libero laoreet sollicitudin.</p>
                    <p>Proin nec eros ut libero laoreet sollicitudin. Suspendisse sit amet scelerisque mauris.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <TestimonialSection title="Testimonial" />
      <ContactSection title="Get in touch." />
      <PartnerLogo />
    </>
  );
};

export default CaseStudy;
