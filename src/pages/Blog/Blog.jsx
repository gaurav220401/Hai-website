import React from 'react';
import { Link } from 'react-router-dom';
import assets from '../../data/staticAssets.json';
import SectionTop from '../../components/SectionTop';
import ContactSection from '../../components/ContactSection';
import PartnerLogo from '../../components/PartnerLogo';

const Blog = () => {
  const blogPosts = [
    { img: assets.blog.blog1, title: 'Tiktok Illegally collecting data sharing', date: 'August 24, 2026', category: 'Marketing' },
    { img: assets.blog.blog2, title: 'How can use our latest news by Monoline', date: 'August 24, 2026', category: 'Design' },
    { img: assets.blog.blog3, title: 'Convincing reasons you need to learn', date: 'August 24, 2026', category: 'Agency' },
    { img: assets.blog.blog4, title: 'The five devices you need to work anytime', date: 'August 24, 2026', category: 'Marketing' },
    { img: assets.blog.blog5, title: 'Where and how to watch live stream today', date: 'August 24, 2026', category: 'Design' },
    { img: assets.blog.blog6, title: 'Learning and growing in the first year', date: 'August 24, 2026', category: 'Agency' },
  ];

  return (
    <>
      <SectionTop title="Blog Page Post" />

      {/* BLOG */}
      <section className="blog_area section-padding">
        <div className="container">
          <div className="row text-center">
            {blogPosts.map((post, index) => (
              <div key={index} className="col-lg-4 col-sm-6 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
                <div className="home_single_blog">
                  <img src={post.img} className="img-fluid" alt="blog-image" />
                  <div className="home_blog_content">
                    <div className="blog_title_info">
                      <h2><Link to="/blog-single">{post.title}</Link></h2>
                      <span>{post.date}</span>
                      <span><Link to="/blog-single">{post.category}</Link></span>
                    </div>
                    <p>Sed do eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet, consectetur elit.</p>
                    <Link className="home_b_btn" to="/blog-single">Read More</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* END BLOG */}

      <ContactSection title="Get in touch." />
      <PartnerLogo />
    </>
  );
};

export default Blog;
