import React from 'react';
import SectionTop from '../../components/SectionTop';
import PartnerLogo from '../../components/PartnerLogo';

const PortfolioGallery = () => {
  const galleries = [
    { title: 'UX Research Planning', category: 'Research' },
    { title: 'Brand Identity Redesign', category: 'Branding' },
    { title: 'Web App Infrastructure', category: 'Web Development' },
    { title: 'Corporate Growth Strategy', category: 'Strategy' },
    { title: 'Creative Web Design', category: 'Web Design' },
    { title: 'Commercial Studio Shoot', category: 'Photography' },
  ];

  return (
    <>
      <SectionTop title="Portfolio Gallery" />

      {/* START PORTFOLIO GALLERY */}
      <section className="portfolio_gallery_area section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>Our Creative Gallery</h2>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>
          <div className="row">
            {galleries.map((g, index) => (
              <div key={index} className="col-lg-4 col-sm-6 col-xs-12" style={{ marginBottom: '30px' }}>
                <div style={{ padding: '40px 20px', background: '#fcfcfc', border: '1px solid #eee', borderRadius: '6px', textAlign: 'center' }}>
                  <span style={{ fontSize: '12px', background: '#007bff', color: '#fff', padding: '3px 8px', borderRadius: '3px', textTransform: 'uppercase', fontWeight: '600' }}>{g.category}</span>
                  <h3 style={{ fontSize: '18px', marginTop: '15px', fontWeight: '600' }}>{g.title}</h3>
                  <p style={{ color: '#666', fontSize: '14px', marginTop: '10px' }}>Exploring visual depth, functional user flow, and elegant composition.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PartnerLogo />
    </>
  );
};

export default PortfolioGallery;
