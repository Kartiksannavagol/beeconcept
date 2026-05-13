import { useState } from 'react';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'ಶ್ರೀಧರ್ ಬನವಾಸಿ ಬಿ.ಸಿ',
    title: 'ಮುಖ್ಯಸ್ಥರು, ಚಟ್ರಮ ಮೀಡಿಯಾ ಪ್ರೊಡಕ್ಷನ್ಸ್',
    profileImage: '/assets/t1-xcMSc3jt.jpg',
    text: 'ಬೀ ಕಾನ್ಸೆಪ್ಟ್, ನಮ್ಮ ಕಲ್ಪನೆಗೆ ರೂಪ ಕೊಡುವ ವಿಶೇಷ ತಂಡ. ನಮ್ಮ ಅವಶ್ಯಕತೆ, ಸೃಜನಶೀಲತೆಗೆ ಅನುಗುಣವಾಗಿ ಉತ್ತಮ ಸೇವೆಯನ್ನು ನೀಡುತ್ತಿದ್ದಾರೆ. ಅವರ ಕ್ರಿಯಾಶೀಲತೆ, ಬದ್ಧತೆಯ ಗುಣಗಳು ನನಗೆ ತುಂಬಾ ಇಷ್ಟವಾಗಿವೆ.',
  },
  {
    id: 2,
    name: 'Prakash S Mudulkar',
    title: 'CEO of Sterkros',
    profileImage: '/assets/t2-iUX6M5gu.jpg',
    text: 'Thanks for the impressive Sterkros logo design! It perfectly captures our brand essence with elegance and simplicity. The choice of colors is brilliant, and the scalability and versatility are outstanding.',
  },
  {
    id: 3,
    name: 'Sunil D',
    title: 'Founder of Om Enterprise',
    profileImage: '/assets/t3-QsqgeDIk.jpg',
    text: 'Well-known trustworthy Advertising agency, More Reliable & Well Service Provider. I Suggest Bee concept For website creation and logo Designs.',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(c => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent(c => (c + 1) % TESTIMONIALS.length);

  const t = TESTIMONIALS[current];

  return (
    <section className="bg-beebg font-Poppins-Regular flex flex-col py-1" id="testimonials">
      <div className="mb-6 mx-6 sm:mx-8 md:mx-16 lg:mx-24">
        <h4 className="text-white text-lg sm:text-3xl lg:text-4xl font-Poppins-Light">
          • Client Testimonials &amp; Reviews
        </h4>
        <h2 className="text-white text-2xl sm:text-4xl lg:text-6xl font-Poppins-Regular mt-4">
          What our happy clients <br /> say about us
        </h2>
      </div>

      <div className="relative bg-beebg_light text-white px-2 rounded-3xl mx-6 sm:mx-8 md:mx-16 lg:mx-24 py-6 md:py-8 lg:py-12">
        {/* Desktop tabs */}
        <div className="hidden md:flex justify-between items-center mb-8 mx-10 md:mx-16 xl:mx-24">
          <button className="bg-arrow_button rounded-full w-10 h-10 flex items-center justify-center shadow-md" onClick={prev}>
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="grid justify-center grid-cols-3 gap-6 mx-4">
            {TESTIMONIALS.map((tm, i) => (
              <div
                key={tm.id}
                className={`flex items-center px-2 py-2 cursor-pointer ${current === i ? 'border-b-2 border-yellow-400' : ''}`}
                onClick={() => setCurrent(i)}
              >
                <img src={tm.profileImage} alt={tm.name} className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 rounded-full mr-4 object-cover" />
                <div className="text-left">
                  <h5 className="text-sm md:text-xs lg:text-base xl:text-lg font-Poppins-Regular">{tm.name}</h5>
                  <p className="text-xs md:text-[10px] lg:text-sm font-Poppins-Light">{tm.title}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="bg-arrow_button rounded-full w-10 h-10 flex items-center justify-center shadow-md" onClick={next}>
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Mobile tabs */}
        <div className="flex md:hidden relative items-center justify-center mx-10 sm:mx-16 my-4">
          <button className="bg-arrow_button rounded-full w-10 h-10 flex items-center justify-center shadow-md absolute left-0 top-1/2 -translate-y-1/2" onClick={prev}>
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <img src={t.profileImage} alt={t.name} className="w-9 h-9 sm:w-12 sm:h-12 rounded-full mr-4 object-cover" />
          <div className="text-left">
            <h5 className="font-Poppins-Regular text-[12px] sm:text-lg">{t.name}</h5>
            <p className="text-[10px] font-Poppins-Light">{t.title}</p>
          </div>
          <button className="bg-arrow_button rounded-full w-10 h-10 flex items-center justify-center shadow-md absolute right-0 top-1/2 -translate-y-1/2" onClick={next}>
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Quote content */}
        <div className="flex flex-row items-center mx-0 md:mx-20 lg:mx-26 h-[270px]">
          <img
            src={t.profileImage}
            alt={t.name}
            className="w-0 h-4 mx-2 xl:w-56 xl:h-56 xl:mx-24 rounded-lg object-cover"
          />
          <div className="flex flex-row text-left">
            <img src="/assets/yellow_quotes-xql_Q3et.png" alt="quote" className="w-4 h-4 mx-2 self-start mt-1" />
            <img src="/assets/bg_quotes-C6k2BJ0N.png" alt="" className="absolute -my-12 opacity-10 w-24 h-24" />
            <p className="text-white pr-6 xl:pr-20 font-Poppins-Light text-sm sm:text-base md:text-lg lg:text-xl xl:text-xl leading-relaxed">
              {t.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
