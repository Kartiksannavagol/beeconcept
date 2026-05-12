import { Link } from 'react-router-dom';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import '../styles/services.css';
import '../styles/global.css';

const services = [
  {
    side: 'left',
    name: 'Branding',
    desc: 'Creating Designs That\nAlign With Your Brand\nAnd Captivate Your\nAudience.',
    video: '/assets/videos/services/Branding.mp4',
    items: [
      { label: 'Brand Strategy', active: false },
      { label: 'Brand Design', active: true },
      { label: 'Brand Guidelines', active: false },
      { label: 'Brand Tone Of Voice', active: false },
      { label: 'Brand Implementation', active: false },
    ],
  },
  {
    side: 'right',
    name: 'Ui/Ux',
    desc: 'Creating Designs That\nAlign With Your Brand\nAnd Captivate Your\nAudience.',
    video: '/assets/videos/services/uiux.mp4',
    items: [
      { label: 'Interface', active: false },
      { label: 'Wireframe', active: true },
      { label: 'User Research', active: true },
    ],
  },
  {
    side: 'left',
    name: 'Website',
    desc: 'A website Is A Brand\'s\nGateway, Instantly\nBroadcasting Powerful\nContent To A Global\nAudience.',
    video: '/assets/videos/services/website.mp4',
    items: [
      { label: 'Web Design', active: false },
      { label: 'Responsive Web Design', active: false },
      { label: 'Wireframes', active: false },
    ],
  },
  {
    side: 'right',
    name: '3D',
    desc: 'Innovative 3D Solutions,\nRedefining Creativity And\nSetting New Benchmarks\nIn Interior, Exterior And\nProduct Visualization.',
    video: '/assets/videos/services/3D.mp4',
    items: [
      { label: 'Interior', active: false },
      { label: 'Exterior', active: false },
      { label: 'Product Props', active: false },
    ],
  },
  {
    side: 'left',
    name: 'Animation',
    desc: 'Dynamic Motion\nGraphics, Pushing\nBoundaries And Setting\nNew Industry Standards.',
    video: '/assets/videos/services/animation.mp4',
    items: [
      { label: 'Promo', active: false },
      { label: 'Product Advertising', active: true },
      { label: 'Video Editing', active: false },
      { label: 'Informative Video', active: false },
      { label: 'Motion Graphics', active: false },
    ],
  },
];

export default function Services() {
  return (
    <div className="services-page">
      <Header />

      <section className="svc-hero">
        <p className="hero-label">• Service</p>
        <h1 className="hero-heading">
          An Advertising<br />
          Agency Driven By<br />
          Creative Expertise
        </h1>
        <div className="marquee-area">
          <div className="marquee-row marquee-row-1">
            <div className="marquee-inner">
              {[...Array(4)].map((_, i) => (
                <span key={i} className="marquee-solid">
                  Our development team ensures a multidisciplinary, holistic research process.&nbsp;&nbsp;&nbsp;
                </span>
              ))}
            </div>
          </div>
          <div className="marquee-row marquee-row-2">
            <div className="marquee-inner">
              {[...Array(4)].map((_, i) => (
                <span key={i} className="marquee-outline">
                  Our development team ensures a multidisciplinary, holistic research process.&nbsp;&nbsp;&nbsp;
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {services.map((svc, i) => {
        const isLeft = svc.side === 'left';
        return (
          <section key={i} className="svc-section">
            {isLeft ? (
              <>
                <div className="svc-left">
                  <h2 className="svc-name">{svc.name}</h2>
                  <p className="svc-desc">{svc.desc.split('\n').map((l, j) => <span key={j}>{l}<br /></span>)}</p>
                </div>
                <div className="svc-right">
                  <div className="svc-video-box">
                    <video autoPlay muted loop playsInline>
                      <source src={svc.video} type="video/mp4" />
                    </video>
                  </div>
                  <ul className="svc-subitems">
                    {svc.items.map((item, j) => (
                      <li key={j} className={item.active ? 'active' : ''}>{item.label}</li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <>
                <div className="svc-left">
                  <div className="svc-video-box">
                    <video autoPlay muted loop playsInline>
                      <source src={svc.video} type="video/mp4" />
                    </video>
                  </div>
                  <ul className="svc-subitems left-align">
                    {svc.items.map((item, j) => (
                      <li key={j} className={item.active ? 'active' : ''}>{item.label}</li>
                    ))}
                  </ul>
                </div>
                <div className="svc-right">
                  <h2 className="svc-name-right">{svc.name}</h2>
                  <p className="svc-desc-right">{svc.desc.split('\n').map((l, j) => <span key={j}>{l}<br /></span>)}</p>
                </div>
              </>
            )}
          </section>
        );
      })}

      <section className="svc-work-section">
        <div className="svc-work-top">
          <div>
            <p className="svc-work-label">• More Good Stuff</p>
            <h2 className="svc-work-title">Latest From<br />Our Studio</h2>
          </div>
          <Link to="/#works" className="btn-browse">Browse our work</Link>
        </div>
        <div className="svc-work-grid">
          <div className="svc-work-card">
            <video autoPlay muted loop playsInline>
              <source src="/assets/videos/services/video1.mp4" type="video/mp4" />
            </video>
            <div className="work-card-bar">
              <div className="work-card-tags">
                <span>Magazine</span>
                <span>Cover Page</span>
                <span>Layout</span>
              </div>
              <div className="arrow-circle">
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 11 L11 2 M4.5 2 H11 V8.5" />
                </svg>
              </div>
            </div>
          </div>
          <div className="svc-work-card">
            <video autoPlay muted loop playsInline>
              <source src="/assets/videos/services/video2.mp4" type="video/mp4" />
            </video>
            <div className="work-card-bar">
              <div className="work-card-tags">
                <span>Branding</span>
                <span>Package</span>
              </div>
              <div className="arrow-circle">
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 11 L11 2 M4.5 2 H11 V8.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
