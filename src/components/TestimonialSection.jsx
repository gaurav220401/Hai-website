import React from 'react';
import assets from '../data/staticAssets.json';

const TestimonialSection = ({ title = "From Our client" }) => {
  const testimonials = [
    { img: assets.testimonial.testimonial1, text: "Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor ut labore.", name: "Alex Chohan", role: "Director, Accurate themes", delay: "0.1s" },
    { img: assets.testimonial.testimonial2, text: "Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor ut labore.", name: "Johnson Brown", role: "Marketing Head, Spyro themes", delay: "0.2s" },
    { img: assets.testimonial.testimonial3, text: "Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor ut labore.", name: "Devid Miller", role: "Founder, theme ocean", delay: "0.3s" },
    { img: assets.testimonial.testimonial4, text: "Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor ut labore.", name: "Maya Khan", role: "Chairman, Web template", delay: "0.4s" },
  ];

  return (
    <>
      {/* TESTIMONIALS */}
      <div className="testimonial_area section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>{title}</h2>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>
          <div className="row">
            <div className="col-lg-10 offset-lg-1 col-sm-12 col-xs-12">
              <div className="row">
                {testimonials.map((t, index) => (
                  <div key={index} className="col-lg-6 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay={t.delay} data-wow-offset="0">
                    <div className="single_testimonial">
                      <div className="testimonial_img">
                        <img src={t.img} alt="testimonial-image" />
                      </div>
                      <p>{t.text}</p>
                      <h4>{t.name}</h4>
                      <h5>{t.role}</h5>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* END TESTIMONIALS */}
    </>
  );
};

export default TestimonialSection;
