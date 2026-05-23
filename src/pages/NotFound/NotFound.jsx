import React from 'react';
import { Link } from 'react-router-dom';
import SectionTop from '../../components/SectionTop';

const NotFound = () => {
  return (
    <>
      <SectionTop title="Page Not Found" />

      {/* START 404 */}
      <section className="error_area section-padding">
        <div className="container">
          <div className="row text-center">
            <div className="col-lg-8 offset-lg-2 col-sm-12 col-xs-12">
              <div className="error_content">
                <h1 style={{ fontSize: '120px', fontWeight: '800', color: '#007bff' }}>404</h1>
                <h2>Page Not Found</h2>
                <p>The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
                <Link className="btn_one" to="/" style={{ marginTop: '20px', display: 'inline-block' }}>Go to Home</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
