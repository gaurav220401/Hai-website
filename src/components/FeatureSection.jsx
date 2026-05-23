import React from 'react';
import assets from '../data/staticAssets.json';

const FeatureSection = ({ showSectionTitle = true, extraClass = '' }) => {
  const features = [
    { icon: assets.icons.research, title: 'UX Research', delay: '0.1s' },
    { icon: assets.icons.brand, title: 'Brand Identity', delay: '0.1s' },
    { icon: assets.icons.web, title: 'Web Development', delay: '0.2s' },
    { icon: assets.icons.strategy, title: 'Business Strategy', delay: '0.3s' },
    { icon: assets.icons.design, title: 'Web Design', delay: '0.4s' },
    { icon: assets.icons.photo, title: 'Photography', delay: '0.5s' },
  ];

  return (
    <>
      {/* FEATURES */}
      <section className={`feature_area ${extraClass}`}>
        <div className="container">
          <div className={`row ${showSectionTitle ? 'feature_bg' : 'text-center'}`}>
            {showSectionTitle && (
              <div className="section-title text-center">
                <h2>What we do</h2>
                <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
              </div>
            )}
            {features.map((f, index) => (
              <div key={index} className="col-lg-4 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay={f.delay} data-wow-offset="0">
                <div className="single_feature">
                  <img src={f.icon} alt="icon" />
                  <h4>{f.title}</h4>
                  <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* END FEATURES */}
    </>
  );
};

export default FeatureSection;
