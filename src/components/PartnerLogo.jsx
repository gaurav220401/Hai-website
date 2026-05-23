import React from 'react';
import assets from '../data/staticAssets.json';

const PartnerLogo = () => {
  const partners = [
    { img: assets.partner.partner1, className: 'single_logo single_logo_bm', delay: '0.1s' },
    { img: assets.partner.partner2, className: 'single_logo', delay: '0.2s' },
    { img: assets.partner.partner3, className: 'single_logo single_logo_bm', delay: '0.3s' },
    { img: assets.partner.partner4, className: 'single_logo', delay: '0.4s' },
    { img: assets.partner.partner5, className: 'single_logo', delay: '0.5s' },
    { img: assets.partner.partner6, className: 'single_logo', delay: '0.6s' },
  ];

  return (
    <>
      {/* START PARTNER LOGO */}
      <div className="partner-logo section-padding">
        <div className="container">
          <div className="row text-center">
            {partners.map((partner, index) => (
              <div key={index} className="col-lg-2 col-sm-4 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay={partner.delay} data-wow-offset="0">
                <div className={partner.className}>
                  <a href="#"><img src={partner.img} alt="" className="img-fluid" /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* END PARTNER LOGO */}
    </>
  );
};

export default PartnerLogo;
