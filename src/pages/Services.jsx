import { useState } from 'react';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import { Link } from 'react-router-dom';

const MARQUEE_TEXT = 'Our design and development team ensures a multidisciplinary, holistic research process.\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0';

function ServiceSection({ name, videoSrc, leftItems, rightDesc, reverse, fontSize = 'text-4xl md:text-6xl lg:text-8xl', slashSize = '' }) {
  const [hovered, setHovered] = useState([]);

  const handleEnter = item => setHovered(h => [...h, item]);
  const handleLeave = item => setHovered(h => h.filter(i => i !== item));

  const itemList = items => (
    <ul className="space-y-2 sm:space-y-3 md:space-y-4 lg:space-y-5 xl:space-y-6 text-[13px] md:text-xl lg:text-2xl">
      {items.map(item => (
        <li
          key={item}
          className="flex items-center gap-2 group"
          onMouseEnter={() => handleEnter(item)}
          onMouseLeave={() => handleLeave(item)}
        >
          <span className={`${hovered.includes(item) ? 'text-white' : 'text-beebg group-hover:text-white'} transition-all duration-500 ease-in-out`}>~</span>
          <span className={`${hovered.includes(item) ? 'text-white' : 'text-gray-400'} transition-all duration-500 ease-in-out`}>{item}</span>
        </li>
      ))}
    </ul>
  );

  const desc = (
    <p className={`text-[13px] sm:text-xl md:text-2xl lg:text-3xl xl:text-5xl font-Poppins-Light text-white leading-loose ${reverse ? 'text-right' : ''}`}>
      <span>
        Creating Designs That <br />
        Align With Your Brand <br />
        And Captivate Your <br />
        Audience.
      </span>
    </p>
  );

  const videoBox = (
    <video className={`${reverse ? 'w-16 sm:w-36 h-auto lg:w-40 md:w-28' : 'w-28 h-auto sm:w-36 lg:w-80 lg:mt-10 md:w-48'}`}
      src={videoSrc} loop autoPlay muted playsInline />
  );

  if (reverse) {
    return (
      <div className="text-white py-6 md:py-8 lg:py-10 xl:py-14">
        <div className="flex flex-row-reverse lg:flex-row-reverse items-center justify-between">
          <h1 className={`${fontSize} font-Poppins-Regular-500 reveal-text`}>
            {name}{slashSize && <span className={slashSize}>/</span>}Ux
          </h1>
          {videoBox}
        </div>
        <div className="flex flex-row justify-between lg:flex-row gap-20 py-5 md:py-8 lg:py-10 xl:py-14">
          <div className="flex-1">{itemList(leftItems)}</div>
          <div className="text-right">{desc}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6 md:py-8 lg:py-10 xl:py-14">
      <div className="flex flex-row lg:flex-row items-center justify-between">
        <h1 className={`${fontSize} font-Poppins-Regular-500`}>{name}</h1>
        {videoBox}
      </div>
      <div className="flex justify-between flex-row lg:flex-row items-start gap-4">
        <div className="flex-2 h-32 reveal-text">{rightDesc || desc}</div>
        <div>{itemList(leftItems)}</div>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <div className="bg-beebg text-beetxt pt-20">
      <Header isLoading={false} />

      {/* Hero */}
      <div className="flex px-6 sm:px-8 md:px-16 lg:px-24 lg:flex-row items-center gap-12">
        <div className="flex flex-col relative py-4 md:py-8 lg:py-16">
          <h2 className="text-lg md:text-3xl lg:text-4xl font-Poppins-Regular text-beetxt mb-8 relative z-10">• Service</h2>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-Poppins-Medium">
            An Advertising <br /> Agency Driven By <br /> Creative Expertise
          </h2>
        </div>
      </div>

      {/* Dual marquee */}
      <div className="mb-5 pt-10 sm:pt-2 md:pt-4 lg:pt-8">
        <div className="relative overflow-hidden">
          <div className="flex animate-scrollLeft whitespace-nowrap">
            {[0,1,2,3].map(i => (
              <p key={i} className="text-3xl md:text-3xl lg:text-6xl font-Poppins-Bold pt-2 pr-16">
                {MARQUEE_TEXT}
              </p>
            ))}
          </div>
          <div className="flex animate-scrollRight whitespace-nowrap pb-2 mt-2">
            {[0,1,2,3,4].map(i => (
              <p
                key={i}
                className="text-3xl md:text-3xl lg:text-6xl font-Poppins-Bold text-beebg pr-16"
                style={{ WebkitTextStroke: '1px white' }}
              >
                {MARQUEE_TEXT}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="px-6 sm:px-8 md:px-16 lg:px-24">
        {/* Branding */}
        <ServiceSection
          name="Branding"
          videoSrc="/assets/Branding-DyVkBuHP.mp4"
          leftItems={['Brand Strategy','Brand Design','Brand Guidelines','Brand Tone Of Voice','Brand Implementation']}
        />
        <hr className="border-gray-500" />

        {/* Ui/Ux */}
        <div className="text-white py-6 md:py-8 lg:py-10 xl:py-14">
          <div className="flex flex-row-reverse lg:flex-row-reverse items-center justify-between">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-Poppins-Regular-500 reveal-text">
              Ui<span className="text-5xl md:text-6xl lg:text-9xl">/</span>Ux
            </h1>
            <video className="w-16 sm:w-36 h-auto lg:w-40 md:w-28" src="/assets/uiux-D-iV92Em.mp4" loop autoPlay muted playsInline />
          </div>
          <div className="flex flex-row justify-between lg:flex-row gap-20 py-5 md:py-8 lg:py-10 xl:py-14">
            <div className="flex-1">
              {['Interface','Wireframe','User Research'].map(item => (
                <div key={item} className="flex items-center gap-2 group mb-4 md:mb-6">
                  <span className="text-beebg group-hover:text-white transition-all duration-500">~</span>
                  <span className="text-gray-400 group-hover:text-white transition-all duration-500 text-[13px] md:text-xl lg:text-2xl">{item}</span>
                </div>
              ))}
            </div>
            <div className="text-right">
              <p className="text-[13px] sm:text-xl md:text-2xl lg:text-3xl xl:text-5xl font-Poppins-Light">
                <span>Creating Designs That<br /> Align With Your Brand<br /> And Captivate Your<br /> Audience.</span>
              </p>
            </div>
          </div>
        </div>

        <hr className="border-gray-500" />

        {/* Website */}
        <div className="text-white py-6 md:py-8 lg:py-10 xl:py-14">
          <div className="flex flex-row lg:flex-row items-center justify-between gap-10">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-Poppins-Regular-500">Website</h1>
            <video className="w-28 sm:w-36 h-auto lg:w-72 md:w-48" src="/assets/website-BKOOTA4S.mp4" loop autoPlay muted playsInline />
          </div>
          <div className="flex flex-row mb-10 md:mb-16 lg:mb-36 xl:mb-40 justify-between lg:flex-row items-start">
            <div className="h-32 reveal-text">
              <p className="text-[13px] sm:text-xl md:text-2xl lg:text-3xl xl:text-5xl font-Poppins-Light text-white">
                <span>A website Is A Brand's<br />Gateway, Instantly <br />Broadcasting Powerful<br />Content To A Global<br />Audience.</span>
              </p>
            </div>
            <div>
              {['Web Design','Responsive Web Design','Wireframes'].map(item => (
                <div key={item} className="flex items-center gap-2 group mb-4 md:mb-6">
                  <span className="text-beebg group-hover:text-white transition-all duration-500">~</span>
                  <span className="text-gray-400 group-hover:text-white transition-all duration-500 text-[13px] md:text-xl lg:text-2xl">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <hr className="border-gray-500" />

        {/* 3D */}
        <div className="text-white py-6 md:py-8 lg:py-10 xl:py-14">
          <div className="flex flex-row-reverse lg:flex-row-reverse items-center justify-between">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-Poppins-Regular-500 reveal-text">3D</h1>
            <video className="w-16 sm:w-36 h-auto lg:w-40 md:w-28" src="/assets/3D-BDUiwJ0r.mp4" loop autoPlay muted playsInline />
          </div>
          <div className="flex flex-row justify-between lg:flex-row gap-20 py-5 md:py-8 lg:py-10 xl:py-14">
            <div className="flex-1">
              {['Interior','Exterior','Product Props'].map(item => (
                <div key={item} className="flex items-center gap-2 group mb-4 md:mb-6">
                  <span className="text-beebg group-hover:text-white transition-all duration-500">~</span>
                  <span className="text-gray-400 group-hover:text-white transition-all duration-500 text-[13px] md:text-xl lg:text-2xl">{item}</span>
                </div>
              ))}
            </div>
            <div className="text-right">
              <p className="text-[13px] sm:text-xl md:text-2xl lg:text-3xl xl:text-5xl font-Poppins-Light">
                <span>Innovative 3D Solutions,<br />Redefining Creativity And<br />Setting New Benchmarks<br />In Interior, Exterior, And<br />Product Visualization.</span>
              </p>
            </div>
          </div>
        </div>

        <hr className="border-gray-500" />

        {/* Animation */}
        <div className="text-white py-6 md:py-8 lg:py-10 xl:py-14">
          <div className="flex flex-row lg:flex-row items-center justify-between">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-Poppins-Regular-500">Animation</h1>
            <video className="w-28 h-auto sm:w-36 lg:w-80 lg:mt-10 md:w-48" src="/assets/animation-BeAB9WIS.mp4" loop autoPlay muted playsInline />
          </div>
          <div className="flex justify-between flex-row lg:flex-row items-start gap-4">
            <div className="flex-2 h-32 reveal-text">
              <p className="text-[13px] sm:text-xl md:text-2xl lg:text-3xl xl:text-5xl font-Poppins-Light text-white">
                <span>Dynamic Motion<br />Graphics, Pushing<br />Boundaries And Setting<br />New Industry Standards.</span>
              </p>
            </div>
            <div>
              {['Promo','Product Advertising','Video Editing','Informative Video','Motion Graphics'].map(item => (
                <div key={item} className="flex items-center gap-2 group mb-4 md:mb-6">
                  <span className="text-beebg group-hover:text-white transition-all duration-500">~</span>
                  <span className="text-gray-400 group-hover:text-white transition-all duration-500 text-[13px] md:text-xl lg:text-2xl">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
