import React from 'react';
import SectionTop from '../../components/SectionTop';
import PartnerLogo from '../../components/PartnerLogo';

const BlogSingle = () => {
  return (
    <>
      <SectionTop title="Single Blog Details" />

      {/* START BLOG SINGLE */}
      <section className="blog_single_area section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 col-sm-12 col-xs-12">
              <div className="single_blog_content">
                <span style={{ color: '#007bff', fontWeight: '600' }}>Sep 01, 2026 | By Admin</span>
                <h2 style={{ fontSize: '32px', fontWeight: '700', marginTop: '15px', marginBottom: '25px', lineHeight: '1.4' }}>Tiktok Illegally collecting data sharing</h2>
                <div style={{ color: '#555', fontSize: '16px', lineHeight: '1.9' }}>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent scelerisque, sapien sit amet convallis hendrerit, ante tortor fringilla massa, non bibendum lorem magna in purus. Duis ultrices risus vitae tortor viverra, vitae placerat felis sodales. Ut luctus, ex at tincidunt eleifend, arcu ante scelerisque est, in tincidunt elit libero quis magna.</p>
                  <p style={{ margin: '25px 0', borderLeft: '4px solid #007bff', paddingLeft: '20px', fontStyle: 'italic', color: '#666' }}>
                    "Our objective must always be to safeguard privacy metrics while delivering optimized data accessibility guidelines."
                  </p>
                  <p>Suspendisse et purus sed purus cursus convallis eu nec enim. Cras nec egestas ex. In dictum imperdiet arcu, volutpat pulvinar elit bibendum in. Nam dictum purus eget erat tempus convallis.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PartnerLogo />
    </>
  );
};

export default BlogSingle;
