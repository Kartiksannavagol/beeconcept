import { useState } from 'react';

const filters = [
  { label: 'All Work',   value: 'all' },
  { label: 'Branding',   value: 'branding' },
  { label: 'Package',    value: 'package' },
  { label: '3D Renders', value: 'render' },
  { label: 'Ui/Ux',      value: 'ui' },
  { label: 'Web Design', value: 'web' },
];

const works = [
  { video: '/assets/videos/work1.mp4', tags: ['Branding', '3D Renders', 'Animation', 'Package'], title: '2022 • Sterkros',     categories: 'branding package render', bgClass: '' },
  { video: '/assets/videos/work2.mp4', tags: ['Branding', '3D Renders', 'Animation', 'Package'], title: '2022 • Kalpa',        categories: 'branding package render', bgClass: 'light-bg', extra: 'top-space' },
  { video: '/assets/videos/work3.mp4', tags: ['Branding'],                                        title: '2022 • Logo Designs', categories: 'branding', bgClass: '' },
  { video: '/assets/videos/work4.mp4', tags: ['3D Renders', 'Animation', 'Package'],              title: '2023 • Package design', categories: 'package render', bgClass: 'beige-bg' },
  { video: '/assets/videos/work5.mp4', tags: ['3D Renders', 'Animation'],                         title: '2023 • 3D',           categories: 'render', bgClass: '' },
  { video: '/assets/videos/work6.mp4', tags: ['Web Design', 'Interface', 'Ui/Ux'],                title: '2023 • Website Design', categories: 'ui web', bgClass: 'cyan-bg' },
  { video: '/assets/videos/work7.mp4', tags: ['Ui/Ux'],                                           title: '2023 • UI/UX Projects', categories: 'ui', bgClass: 'dark-bg' },
  { video: '/assets/videos/work8.mp4', tags: ['Magazine', 'Cover Page', 'Layout'],                title: '2023 • Magazines',     categories: 'magazine', bgClass: '' },
  { video: '/assets/videos/work9.mp4', tags: ['Title Design'],                                    title: '2023 • Title Design',  categories: 'branding', bgClass: '' },
];

export default function WorksSection() {
  const [active, setActive] = useState('all');

  const visible = works.filter(w =>
    active === 'all' || w.categories.split(' ').includes(active)
  );

  return (
    <section className="works-section" id="works">
      <div className="works-container">
        <div className="works-top">
          <div>
            <h5>• Our Works</h5>
            <h2>Take a look at<br />our projects</h2>
          </div>
        </div>

        <div className="works-filters">
          {filters.map(f => (
            <span
              key={f.value}
              className={active === f.value ? 'active' : ''}
              onClick={() => setActive(f.value)}
            >
              {f.label}
            </span>
          ))}
        </div>

        <div className="works-grid">
          {visible.map((w, i) => (
            <div key={i} className={`work-card${w.extra ? ' ' + w.extra : ''}`}>
              <div className={`work-video${w.bgClass ? ' ' + w.bgClass : ''}`}>
                <video autoPlay muted loop playsInline>
                  <source src={w.video} type="video/mp4" />
                </video>
                <div className="work-overlay">
                  <div className="overlay-tags">
                    {w.tags.map((t, j) => <span key={j}>{t}</span>)}
                  </div>
                  <div className="overlay-arrow">↗</div>
                </div>
              </div>
              <h3>{w.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
