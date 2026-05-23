import React from 'react';
import SectionTop from '../../components/SectionTop';
import ContactSection from '../../components/ContactSection';
import PartnerLogo from '../../components/PartnerLogo';

const Faq = () => {
  return (
    <>
      <SectionTop title="Frequently Asked Questions" />

      {/* START FAQ */}
      <section id="faq" className="faq1-area section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>Frequently Asked Questions</h2>
            <p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.</p>
          </div>
          <div className="row">
            <div className="col-lg-10 offset-lg-1 col-12">
              <div className="faq-tab-content tab-content">
                <div className="tab-pane fade show active">
                  <div className="faq_tab">
                    <div className="card active" style={{ marginBottom: '20px', border: '1px solid #eee', padding: '20px', borderRadius: '5px' }}>
                      <div className="card-header" style={{ background: 'none', border: 'none', padding: '0' }}>
                        <h5 className="mb-0" style={{ fontSize: '18px', fontWeight: '600' }}>What is Design?</h5>
                      </div>
                      <div className="card-body" style={{ padding: '15px 0 0 0', color: '#666' }}>
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever.
                      </div>
                    </div>
                    <div className="card" style={{ marginBottom: '20px', border: '1px solid #eee', padding: '20px', borderRadius: '5px' }}>
                      <div className="card-header" style={{ background: 'none', border: 'none', padding: '0' }}>
                        <h5 className="mb-0" style={{ fontSize: '18px', fontWeight: '600' }}>What are the best Web Design Companies?</h5>
                      </div>
                      <div className="card-body" style={{ padding: '15px 0 0 0', color: '#666' }}>
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever.
                      </div>
                    </div>
                    <div className="card" style={{ marginBottom: '20px', border: '1px solid #eee', padding: '20px', borderRadius: '5px' }}>
                      <div className="card-header" style={{ background: 'none', border: 'none', padding: '0' }}>
                        <h5 className="mb-0" style={{ fontSize: '18px', fontWeight: '600' }}>How to grow as a web developer?</h5>
                      </div>
                      <div className="card-body" style={{ padding: '15px 0 0 0', color: '#666' }}>
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever.
                      </div>
                    </div>
                    <div className="card" style={{ marginBottom: '20px', border: '1px solid #eee', padding: '20px', borderRadius: '5px' }}>
                      <div className="card-header" style={{ background: 'none', border: 'none', padding: '0' }}>
                        <h5 className="mb-0" style={{ fontSize: '18px', fontWeight: '600' }}>What is the best platform for work?</h5>
                      </div>
                      <div className="card-body" style={{ padding: '15px 0 0 0', color: '#666' }}>
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIRE US */}
      <div className="hire_us_area section-padding">
        <div className="container">
          <div className="row">
            <div className="offset-lg-1 col-lg-10 col-sm-12 col-xs-12">
              <div className="row">
                <div className="col-lg-12">
                  <div className="hire_content text-center">
                    <h2>Want to work with us?</h2>
                    <p style={{ margin: '15px 0' }}>Sed do eiusmod tempor incididunt ut labore Lorem ipsum dolor sit amet consectetur elit.</p>
                    <a className="btn_one" href="/contact">Contact us</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ContactSection title="Get in touch." />
      <PartnerLogo />
    </>
  );
};

export default Faq;
