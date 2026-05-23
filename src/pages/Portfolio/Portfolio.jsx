import React from 'react';
import { Link } from 'react-router-dom';
import assets from '../../data/staticAssets.json';
import SectionTop from '../../components/SectionTop';

const Portfolio = () => {
  const projects = [
    { img: assets.portfolio.portfolio1, num: '01', title: 'Website Design Agency' },
    { img: assets.portfolio.portfolio2, num: '02', title: 'Product Marketing' },
    { img: assets.portfolio.portfolio3, num: '03', title: 'App Development' },
    { img: assets.portfolio.portfolio4, num: '04', title: 'Business Strategy' },
  ];

  return (
    <>
      <SectionTop title="Our Projects" />
      <section className="portfolio_project_area section-padding">
        <div className="container">
          <div className="row">
            {projects.map((project, index) => (
              <div key={index} className="col-lg-12 col-sm-12 col-xs-12">
                <div className="single_project">
                  <img src={project.img} className="img-fluid" alt="portfolio" />
                  <h1>{project.num}</h1>
                  <h2>{project.title}</h2>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                  <Link className="btn_one" to="/single-project">View Project</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Portfolio;
