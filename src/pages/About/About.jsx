import React from 'react';
import { Link } from 'react-router-dom';
import assets from '../../data/staticAssets.json';
import SectionTop from '../../components/SectionTop';
import FeatureSection from '../../components/FeatureSection';
import CounterSection from '../../components/CounterSection';
import ContactSection from '../../components/ContactSection';
import PartnerLogo from '../../components/PartnerLogo';

const About = () => {
  const teamMembers = [
    { img: assets.team.team1, name: 'Gary Hunt', role: 'Marketer', delay: '0.1s' },
    { img: assets.team.team2, name: 'Ayoub Fennouni', role: 'Manager', delay: '0.2s' },
    { img: assets.team.team3, name: 'Mark Linomit', role: 'Python Developer', delay: '0.3s' },
    { img: assets.team.team4, name: 'Thompson Luis', role: 'Developer', delay: '0.4s' },
  ];

  return (
    <>
      <SectionTop title="About us" />

      {/* ABOUT PAGE */}
      <section className="about_page_area">
        <div className="container">
          <div className="row text-center">
            <div className="offset-lg-1 col-lg-10 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s" data-wow-offset="0">
              <div className="single_about_content">
                <h2>Prebuilt websites are designed <br />to save you time.</h2>
                <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END ABOUT PAGE */}

      <FeatureSection showSectionTitle={false} extraClass="section-padding" />

      <CounterSection />

      {/* START TEAM MEMBERS */}
      <section id="team" className="team_area section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>Brilliant team</h2>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>
          <div className="row text-center">
            {teamMembers.map((member, index) => (
              <div key={index} className="col-lg-3 col-sm-6 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay={member.delay} data-wow-offset="0">
                <div className="our-team">
                  <div className="single-team">
                    <img src={member.img} className="img-fluid" alt="" />
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </div>
                  <ul className="social">
                    <li><a href="#" className="ti-facebook facebook"></a></li>
                    <li><a href="#" className="ti-twitter twitter"></a></li>
                    <li><a href="#" className="ti-google google"></a></li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* END TEAM MEMBERS */}

      {/* HIRE US */}
      <div className="hire_us_area section-padding">
        <div className="container">
          <div className="row">
            <div className="offset-lg-1 col-lg-10 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.2s" data-wow-offset="0">
              <div className="row">
                <div className="col-lg-4 col-sm-6 col-xs-12">
                  <div className="hire_img">
                    <img src={assets.icons.search} className="img-fluid" alt="" />
                  </div>
                </div>
                <div className="col-lg-8 col-sm-6 col-xs-12">
                  <div className="hire_content">
                    <h2>Want to work with us?</h2>
                    <p>Sed do eiusmod tempor incididunt ut labore Lorem ipsum dolor sit amet consectetur elit.</p>
                    <Link className="btn_one" to="/contact">Contact us</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* END HIRE US */}

      <ContactSection title="Get in touch." />
      <PartnerLogo />
    </>
  );
};

export default About;
