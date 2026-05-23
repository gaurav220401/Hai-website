import React from 'react';
import { Link } from 'react-router-dom';
import assets from '../../data/staticAssets.json';
import FeatureSection from '../../components/FeatureSection';
import CounterSection from '../../components/CounterSection';
import TestimonialSection from '../../components/TestimonialSection';
import ContactSection from '../../components/ContactSection';
import PartnerLogo from '../../components/PartnerLogo';

const Home = () => {
  const portfolioItems = [
    { img: assets.portfolio.portfolio1, colClass: 'col-lg-4 col-sm-6 col-xs-12 portfolio-item mix webtemplate seo' },
    { img: assets.portfolio.portfolio2, colClass: 'col-lg-4 col-sm-6 col-xs-12 portfolio-item mix branding' },
    { img: assets.portfolio.portfolio3, colClass: 'col-lg-4 col-sm-6 col-xs-12 portfolio-item  mix webtemplate digital' },
    { img: assets.portfolio.portfolio4, colClass: 'col-lg-6 col-sm-6 col-xs-12 portfolio-item  mix digital seo' },
    { img: assets.portfolio.portfolio5, colClass: 'col-lg-6 col-sm-6 col-xs-12 portfolio-item mix webtemplate seo' },
  ];

  const blogPosts = [
    { img: assets.blog.blog1, title: 'Tiktok Illegally collecting data sharing', date: 'August 31, 2026', category: 'Marketing', delay: '0.1s' },
    { img: assets.blog.blog2, title: 'How can use our latest news by Monoline', date: 'Sep 01, 2026', category: 'Design', delay: '0.1s' },
    { img: assets.blog.blog3, title: 'Learning and growing in the first year', date: 'Sep 02, 2026', category: 'Agency', delay: '0.1s' },
  ];

  return (
    <>
      {/* START HOME */}
      <section data-stellar-background-ratio="0.3" id="home" className="home_bg" style={{ backgroundImage: `url(${assets.backgrounds.homeBg})`, backgroundSize: 'cover', backgroundPosition: 'center center' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
              <div className="hero-text">
                <h2>We are a full service digital company</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit</p>
                <Link to="/about">Learn More</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END HOME */}

      <FeatureSection showSectionTitle={true} />

      <CounterSection />

      {/* START WHY CHOOSE US */}
      <section className="why_choose_area section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="single_why_choose">
                <h2>We create <br />amazing digital <br />products</h2>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the when an unknown printer took a galley of type and scrambled it to make a type specimen book. It is a long established fact that a reader. It was popularised in the with the release.</p>
                <Link className="btn_one" to="/about">Learn More</Link>
              </div>
            </div>
            <div className="col-lg-6 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="single_why_choose_img">
                <img src={assets.images.homeOffice} className="img-fluid" alt="about-image" />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END WHY CHOOSE US */}

      {/* START PORTFOLIO */}
      <section id="portfolio" className="portfolio_area section-padding">
        <div className="container-fluid">
          <div className="section-title text-center">
            <h2>Latest Works</h2>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>
          <div className="col-lg-12 text-center">
            <div className="portfolio_filter">
              <ul>
                <li className="active filter" data-filter="all">All</li>
                <li className="filter" data-filter=".branding">Branding</li>
                <li className="filter" data-filter=".webtemplate">Web Template</li>
                <li className="filter" data-filter=".seo">SEO</li>
                <li className="filter" data-filter=".digital">Digital Marketing</li>
              </ul>
            </div>
          </div>
          <div className="portfolio-grid">
            <div className="row">
              {portfolioItems.map((item, index) => (
                <div key={index} className={item.colClass}>
                  <div className="single-gallery">
                    <img src={item.img} className="img-fluid" alt="gallery Image" />
                    <a href={item.img} className="gallery_enlarge_icon"><i className="ti-eye"></i></a>
                    <h4><Link to="/single-project">View Project</Link></h4>
                  </div>
                </div>
              ))}
            </div>
            <div className="col-lg-12 text-center">
              <div className="portfolio_btn">
                <Link className="btn_one" to="/portfolio">View More</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END PORTFOLIO */}

      {/* SKILLS */}
      <section className="skills_area section-padding" style={{ backgroundImage: `url(${assets.backgrounds.skillBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-sm-8 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.2s" data-wow-offset="0">
              <div className="skill_bg">
                <div className="skill_content">
                  <h2>Generating New Ideas. Solving Big Problems</h2>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard ever since the when an unknown printer.</p>
                </div>
                <div className="skill_bar">
                  <div className="progress-bar-linear">
                    <p className="progress-bar-text">Web Design
                      <span>85%</span>
                    </p>
                    <div className="progress-bar">
                      <span data-percent="85"></span>
                    </div>
                  </div>
                  <div className="progress-bar-linear">
                    <p className="progress-bar-text">Branding
                      <span>70%</span>
                    </p>
                    <div className="progress-bar">
                      <span data-percent="70"></span>
                    </div>
                  </div>
                  <div className="progress-bar-linear">
                    <p className="progress-bar-text">Mobile App
                      <span>60%</span>
                    </p>
                    <div className="progress-bar">
                      <span data-percent="60"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END SKILLS */}

      {/* PROMOTIONAL AREA */}
      <div className="promotional_area section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12">
              <div className="promotional_content">
                <img src={assets.images.teamImage} className="img-fluid" alt="team-image" />
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* END PROMOTIONAL AREA */}

      <TestimonialSection />

      {/* BLOG */}
      <section className="blog_area section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>Latest Blog</h2>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>
          <div className="row text-center">
            {blogPosts.map((post, index) => (
              <div key={index} className="col-lg-4 col-sm-4 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay={post.delay} data-wow-offset="0">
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

      <ContactSection />
      <PartnerLogo />
    </>
  );
};

export default Home;
