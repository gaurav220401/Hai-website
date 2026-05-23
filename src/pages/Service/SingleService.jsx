import React from 'react';
import SectionTop from '../../components/SectionTop';
import TestimonialSection from '../../components/TestimonialSection';
import PartnerLogo from '../../components/PartnerLogo';

const SingleService = () => {
  return (
    <>
      <SectionTop title="Single Service" />

      {/* START SERVICE MARKETING PAGE */}
      <section className="marketing_area section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-sm-12 col-xs-12">
              <div className="marketing_content">
                <h2>Email Marketing is one of the best way to reach real customer to sale your product easily.</h2>
                <div style={{ padding: '20px 0', fontSize: '16px', color: '#666' }}>
                  <p>Our comprehensive email campaign strategies are designed to connect directly with your target audience, fostering lasting relationships and driving consistent sales growth.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-7 col-sm-12 col-xs-12">
              <div className="marketing_text">
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the when an unknown printer took a galley of type and scrambled it to make a type specimen book. It is a long established fact that a reader. It was popularised in the with the release.</p>
                <p>Ever since the when an unknown printer took a galley of type and scrambled it to make a type specimen book. It is a long established fact that a reader. It was popularised in the with the release.</p>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the when an unknown printer took a galley of type and scrambled it to make a type specimen book. It is a long established fact that a reader. It was popularised in the with the release.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARKETING LIST */}
      <div className="marketing_list_area section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>marketing solutions for what you need</h2>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>
          <div className="row">
            <div className="col-lg-10 offset-lg-1 col-sm-12 col-xs-12">
              <div className="row">
                <div className="col-lg-6 col-sm-12 col-xs-12">
                  <div className="single_marketing">
                    <h3>Grow your audience</h3>
                    <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor ut labore.</p>
                  </div>
                </div>
                <div className="col-lg-6 col-sm-12 col-xs-12">
                  <div className="single_marketing">
                    <h3>Engage with customers</h3>
                    <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor ut labore.</p>
                  </div>
                </div>
                <div className="col-lg-6 col-sm-12 col-xs-12">
                  <div className="single_marketing">
                    <h3>Sell your Product</h3>
                    <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor ut labore.</p>
                  </div>
                </div>
                <div className="col-lg-6 col-sm-12 col-xs-12">
                  <div className="single_marketing">
                    <h3>Boost online sales</h3>
                    <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor ut labore.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TestimonialSection />
      <PartnerLogo />
    </>
  );
};

export default SingleService;
