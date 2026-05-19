import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FILTERS = ['All Work', 'Branding', 'Package', '3D Renders', 'Ui/Ux', 'Web Design'];

const WORKS = [
  { id: 1, title: 'Sterkros',       year: '2022', categories: ['Branding','3D Renders','Animation','Package'], videoPath: '/assets/1-6VgHGL0U.mp4',          PagePath: '/sterkros'    },
  { id: 2, title: 'Kalpa',          year: '2022', categories: ['Branding','3D Renders','Animation','Package'], videoPath: '/assets/1-D3jkv_mG.mp4',          PagePath: '/Kalpa'       },
  { id: 3, title: 'Logo Designs',   year: '2022', categories: ['Branding'],                                    videoPath: '/assets/1-BvQ5gUh-.mp4',          PagePath: '/logo'        },
  { id: 4, title: 'Package design', year: '2023', categories: ['3D Renders','Animation','Package'],            videoPath: '/assets/1-OXpAWiZu.mp4',          PagePath: '/package'     },
  { id: 5, title: '3D', year: '2023', categories: ['3D Renders','Animation'], videoPath: '/assets/h3d-C_AVKx8c.mp4', PagePath: '/3d' },
  { id: 6, title: 'Website Design', year: '2023', categories: ['Web Design','Interface','Ui/Ux'],              videoPath: '/assets/work6.mp4',  PagePath: '/Website'     },
  { id: 7, title: 'UI/UX Projects', year: '2023', categories: ['Ui/Ux'],                                       videoPath: '/assets/01-W49LDOUJ.mp4',         PagePath: '/uiux'        },
  { id: 8, title: 'Magazines',      year: '2023', categories: ['Magazine','Cover Page','Layout'],              videoPath: '/assets/work8.mp4',  PagePath: '/magazine'    },
  { id: 9, title: 'Title Design',   year: '2023', categories: ['Title Design'],                                videoPath: '/assets/htitle-S7xOcvJ7.mp4',     PagePath: '/titledesign' },
];

function WorkCard({ year, title, categories, videoPath, PagePath }) {
  const navigate = useNavigate();

  return (
    <div
      className="relative w-full cursor-pointer"
      onClick={() => navigate(PagePath)}
    >
      <div className="relative w-full rounded-2xl overflow-hidden">
        <video
          className="w-full aspect-video object-cover cursor-pointer"
          muted
          loop
          autoPlay
          playsInline
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
        >
          <source src={videoPath} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4 cursor-pointer
          bg-black/75 hover:bg-gray-600/40 duration-700 px-2 sm:px-4 rounded-lg
          flex items-center justify-between">
          <div className="flex flex-wrap gap-2 sm:gap-4 cursor-default py-2">
            {categories.map((cat, i) => (
              <span key={i} className="text-white/90 text-xs md:text-sm font-Poppins-Regular">{cat}</span>
            ))}
          </div>
          <div className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center flex-shrink-0">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="1.5">
              <path d="M2 10L10 2M4 2h6v6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-1 sm:gap-2 text-beetxt/80 font-Poppins-Regular text-lg sm:text-xl md:text-2xl lg:text-3xl">
        {year}&nbsp;&nbsp;•&nbsp;&nbsp;{title}
      </div>
    </div>
  );
}

export default function WorksSection() {
  const [activeFilter, setActiveFilter] = useState('All Work');

  const visible = activeFilter === 'All Work'
    ? WORKS
    : WORKS.filter(w => w.categories.includes(activeFilter));

  return (
    <section className="bg-beebg px-6 sm:px-8 md:px-16 lg:px-24 py-6 sm:py-14" id="work">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <div className="py-2 md:py-6">
            <h1 className="font-Poppins-Regular text-2xl md:text-3xl xl:text-4xl text-beetxt py-2 md:py-6">
              • Our Works
            </h1>
            <h1 className="font-Poppins-Medium text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-beetxt py-2">
              Take a look at <br /> our projects
            </h1>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-x-12 py-2 md:py-6">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`text-sm md:text-2xl font-Poppins-ExtraLight py-1 md:py-0
                  ${activeFilter === f ? 'text-white' : 'text-white/60 hover:text-white/80'}
                  transition-colors`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Explore Projects (decorative) */}
        <div className="relative" style={{ animation: 'blink 5s infinite' }}>
          <h2
            className="text-5xl font-bold text-right mx-24 hidden lg:block relative -mb-12"
            style={{ WebkitTextStroke: '0.4px #fff', color: 'transparent' }}
          >
            Explore Projects
          </h2>
          <style>{`
            @keyframes blink {
              0%, 50%, 100% { opacity: 1; }
              25%, 75% { opacity: 0; }
            }
          `}</style>
        </div>

        {/* Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-y-24
          ${visible.length % 2 === 0 ? 'sm:pb-24' : ''}`}>
          {visible.map((work, i) => (
            <div key={work.id} className={i % 2 !== 0 ? 'self-start sm:translate-y-24' : 'self-auto'}>
              <WorkCard {...work} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
