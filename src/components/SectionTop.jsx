import React from 'react';
import assets from '../data/staticAssets.json';

const SectionTop = ({ title }) => {
  return (
    <>
      {/* START SECTION TOP */}
      <section className="section-top" style={{ backgroundImage: `url(${assets.backgrounds.sectionTop})`, backgroundSize: 'cover', backgroundPosition: 'center center' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
              <div className="section-top-title">
                <h1>{title}</h1>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END SECTION TOP */}
    </>
  );
};

export default SectionTop;
