import React from 'react';
import assets from '../../data/staticAssets.json';
import SectionTop from '../../components/SectionTop';
import ContactSection from '../../components/ContactSection';
import PartnerLogo from '../../components/PartnerLogo';

const Contact = () => {
  const offices = [
    { city: 'New York', address: '133rd Ave Jamaica, New York(NY)', phone: '+415 256 365', email: 'admin@monoline.com' },
    { city: 'Los Angeles', address: 'E 49th St Los Angeles, California(CA), 90011', phone: '+415 256 365', email: 'support@monoline.com' },
    { city: 'San Francisco', address: '61 Rudden Ave San Francisco, California', phone: '+415 256 365', email: 'info@monoline.com' },
  ];

  return (
    <>
      <SectionTop title="Let's Talk" />
      <section className="address_area section-padding">
        <div className="container">
          <div className="row">
            {offices.map((office, index) => (
              <div key={index} className="col-lg-4 col-sm-4 col-xs-12 text-center">
                <div className="single_address">
                  <h4>{office.city}</h4>
                  <p className="mr_20">{office.address}</p>
                  <p><a href={`tel:${office.phone}`}>{office.phone}</a></p>
                  <p><a href="mailto:">{office.email}</a></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="map">
        <iframe src={assets.externalLinks.googleMap} style={{ border: 0 }} allowFullScreen="" aria-hidden="false" tabIndex="0" title="Google Map"></iframe>
      </div>
      <ContactSection title="Get in touch." />
      <PartnerLogo />
    </>
  );
};

export default Contact;
