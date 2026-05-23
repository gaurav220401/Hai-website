import React from 'react';
import assets from '../data/staticAssets.json';

const CounterSection = () => {
  const counters = [
    { icon: assets.icons.counter1, count: '32652', label: 'Happy Customers', delay: '0.1s' },
    { icon: assets.icons.counter2, count: '21821', label: 'Project Done', delay: '0.2s' },
    { icon: assets.icons.counter3, count: '5660', label: 'In Business', delay: '0.3s' },
    { icon: assets.icons.counter4, count: '11859', label: 'Support Cases', delay: '0.4s', extraClass: 'single-project-mrnone' },
  ];

  return (
    <>
      {/* START COUNTER */}
      <section data-stellar-background-ratio="0.3" className="counter_feature section-padding">
        <div className="container">
          <div className="row text-center">
            {counters.map((c, index) => (
              <div key={index} className="col-lg-3 col-sm-6 col-xs-12 no-padding wow fadeInUp" data-wow-duration="1s" data-wow-delay={c.delay} data-wow-offset="0">
                <div className={`single-project${c.extraClass ? ' ' + c.extraClass : ''}`}>
                  <img src={c.icon} alt="icon" />
                  <h2 className="counter-num">{c.count}</h2>
                  <h4>{c.label}</h4>
                </div>
              </div>
            ))}
          </div>
          <div className="row text-center">
            <div className="col-lg-8 offset-lg-2 col-sm-12 col-xs-12 wow fadeInUp" data-wow-duration="1s" data-wow-delay="0.3s" data-wow-offset="0">
              <div className="video_btn" style={{ backgroundImage: `url(${assets.backgrounds.videoBg})`, backgroundSize: 'cover', backgroundPosition: 'center center' }}>
                <a className="video-play" href={assets.externalLinks.youtubeVideo}><i className="ti-video-clapper"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END COUNTER */}
    </>
  );
};

export default CounterSection;
