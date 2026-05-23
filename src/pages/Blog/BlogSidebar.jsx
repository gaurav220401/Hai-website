import React from 'react';
import SectionTop from '../../components/SectionTop';
import PartnerLogo from '../../components/PartnerLogo';

const BlogSidebar = () => {
  const blogs = [
    { title: 'Tiktok Illegally collecting data sharing', date: 'August 31, 2026' },
    { title: 'How can use our latest news by Monoline', date: 'Sep 01, 2026' },
    { title: 'Learning and growing in the first year', date: 'Sep 02, 2026' },
  ];

  return (
    <>
      <SectionTop title="Blog with Sidebar" />

      {/* START BLOG WITH SIDEBAR */}
      <section className="blog_sidebar_area section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-sm-12 col-xs-12">
              {blogs.map((b, index) => (
                <div key={index} style={{ marginBottom: '40px', paddingBottom: '30px', borderBottom: '1px solid #eee' }}>
                  <span style={{ color: '#007bff', fontWeight: '600', fontSize: '14px' }}>{b.date} | Technology</span>
                  <h2 style={{ fontSize: '26px', fontWeight: '600', marginTop: '10px', marginBottom: '15px' }}>{b.title}</h2>
                  <p style={{ color: '#666', lineHeight: '1.8' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.</p>
                  <a href="#" className="btn_one" style={{ marginTop: '10px', display: 'inline-block' }}>Read More</a>
                </div>
              ))}
            </div>
            <div className="col-lg-4 col-sm-12 col-xs-12">
              <div style={{ padding: '30px', background: '#f9f9f9', borderRadius: '6px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', borderBottom: '2px solid #007bff', paddingBottom: '10px' }}>Search Blog</h3>
                <input type="text" placeholder="Search..." className="form-control" style={{ marginBottom: '30px' }} />

                <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', borderBottom: '2px solid #007bff', paddingBottom: '10px' }}>Categories</h3>
                <ul style={{ listStyle: 'none', padding: '0', color: '#666' }}>
                  <li style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>Email Marketing</li>
                  <li style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>Offline SEO</li>
                  <li style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>Social media marketing</li>
                  <li style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>Web Design</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PartnerLogo />
    </>
  );
};

export default BlogSidebar;
