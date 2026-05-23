import React from 'react';
import SectionTop from '../../components/SectionTop';
import PartnerLogo from '../../components/PartnerLogo';

const Pricing = () => {
  const pricingPlans = [
    { price: '20', name: 'Business' },
    { price: '60', name: 'Standard' },
    { price: '90', name: 'Professional' },
  ];

  return (
    <>
      <SectionTop title="Pricing Table" />

      {/* START PRICING TABLE */}
      <div className="pricing_page section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>Pricing Plan</h2>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>
          <div className="row">
            {pricingPlans.map((plan, index) => (
              <div key={index} className="col-lg-4 col-sm-6 col-xs-12">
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

      <PartnerLogo />
    </>
  );
};

export default Pricing;
