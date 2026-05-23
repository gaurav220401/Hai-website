import React from 'react';
import { Link } from 'react-router-dom';
import assets from '../../data/staticAssets.json';
import SectionTop from '../../components/SectionTop';
import PartnerLogo from '../../components/PartnerLogo';

const Service = () => {
  const services = [
    { icon: assets.icons.research, title: 'Email Marketing', delay: '0.1s' },
    { icon: assets.icons.brand, title: 'Offline SEO', delay: '0.1s' },
    { icon: assets.icons.web, title: 'Social media marketing', delay: '0.2s' },
    { icon: assets.icons.strategy, title: 'Lead Generation', delay: '0.3s' },
    { icon: assets.icons.design, title: 'Web Design', delay: '0.4s' },
    { icon: assets.icons.photo, title: 'Search Engine optimization', delay: '0.5s' },
  ];

  const pricingPlans = [
    { price: '20', name: 'Business', delay: '0.2s' },
    { price: '60', name: 'Standard', delay: '0.3s' },
    { price: '90', name: 'Professional', delay: '0.4s' },
  ];

  return (
    <>
      <SectionTop title="Our Service" />

      {/* SERVICE */}
      <section className="service_area section-padding">
        <div className="container">
          <div className="row text-center">
            {services.map((service, index) => (
              <div key={index} className="col-lg-4 col-sm-6 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay={service.delay} data-wow-offset="0">
                <div className="single_service">
                  <img src={service.icon} alt="icon" />
                  <h4>{service.title}</h4>
                  <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
                  <Link className="btn_one" to="/single-service">More Info</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* END SERVICE */}

      {/* START PRICING TABLE */}
      <div className="pricing-table-area section-padding" style={{ backgroundImage: `url(${assets.backgrounds.pricingBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container">
          <div className="section-title text-center">
            <h2 className="section-title-white">Pricing Plan</h2>
            <p className="section-title-white">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>
          <div className="row">
            {pricingPlans.map((plan, index) => (
              <div key={index} className="col-lg-4 col-sm-6 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay={plan.delay} data-wow-offset="0">
                <div className="pricingTable blue">
                  <div className="pricingTable-header">
                    <div className="price-value">
                      <span className="currency">$</span>
                      <span className="amount">{plan.price}</span>
                      <span className="duration">/month</span>
                    </div>
                  </div>
                  <div className="pricing-content">
                    <h3 className="title">{plan.name}</h3>
                    <ul>
                      <li>PSD to HTML</li>
                      <li>WordPress Theme</li>
                      <li>WordPress Plugin</li>
                      <li>Logo Design</li>
                      <li>WordPress Customization</li>
                    </ul>
                  </div>
                  <div className="pricingTable-signup">
                    <a href="#">Order Now</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* END PRICING TABLE */}

      <PartnerLogo />
    </>
  );
};

export default Service;
