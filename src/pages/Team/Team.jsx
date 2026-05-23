import React from 'react';
import SectionTop from '../../components/SectionTop';
import PartnerLogo from '../../components/PartnerLogo';

const Team = () => {
  const teamMembers = [
    { name: 'Gary Hunt', role: 'Marketer' },
    { name: 'Ayoub Fennouni', role: 'Manager' },
    { name: 'Mark Linomit', role: 'Python Developer' },
    { name: 'Thompson Luis', role: 'Developer' },
  ];

  return (
    <>
      <SectionTop title="Our Team" />

      {/* START TEAM MEMBERS */}
      <section id="team" className="team_area section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>Brilliant team</h2>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>
          <div className="row text-center">
            {teamMembers.map((member, index) => (
              <div key={index} className="col-lg-3 col-sm-6 col-xs-12">
                <div className="our-team" style={{ padding: '30px 15px', background: '#f9f9f9', borderRadius: '8px', marginBottom: '30px' }}>
                  <div className="single-team">
                    <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#333', marginBottom: '5px' }}>{member.name}</h3>
                    <p style={{ color: '#007bff', fontWeight: '500', marginBottom: '15px' }}>{member.role}</p>
                    <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>Dedicated specialist driving creative excellence and digital innovation across all client projects.</p>
                  </div>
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

export default Team;
