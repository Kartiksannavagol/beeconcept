import { useState } from 'react';

const CARDS = [
  {
    id: 1,
    gif:   '/assets/card1-BRuwZxpr.gif',
    still: '/assets/card-1i.png',
    color: 'text-[#7670EA]',
    title: ['Creativity With ', 'Purpose:'],
    desc:  'We bring ideas to life, crafting innovative and meaningful narratives that resonate with your audience.',
    shift: true,
  },
  {
    id: 2,
    gif:   '/assets/card2-DpBMpnAy.gif',
    still: '/assets/card-2i.png',
    color: 'text-[#F43C3C]',
    title: ['Client-Service ', 'Focused:'],
    desc:  'Your vision is our mission. We partner with you to create strategies that elevate your brand.',
    shift: false,
  },
  {
    id: 3,
    gif:   '/assets/card3-Cnl70_Im.gif',
    still: '/assets/card3i-BRguKRRe.png',
    color: 'text-[#58BC83]',
    title: ['Commitment to ', 'Excellence:'],
    desc:  'We strive for perfection in every project, ensuring top-notch quality and outstanding results.',
    shift: true,
  },
  {
    id: 4,
    gif:   '/assets/card4-BfKsg-Rp.gif',
    still: '/assets/card4i-BMbOdytb.png',
    color: 'text-[#3BCDF6]',
    title: ['Integrity in ', 'Action:'],
    desc:  'We uphold the highest ethical standards, fostering trust and transparency in all our relationships.',
    shift: false,
  },
];

export default function ServicesSection() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section className="bg-beebg font-Poppins-Regular overflow-hidden" id="values">
      <div className="bg-beebg flex flex-col px-6 sm:px-8 md:px-16 lg:px-24">
        <h1 className="font-Poppins-Regular text-2xl md:text-3xl xl:text-4xl text-beetxt py-2 md:py-6">
          • Our Values
        </h1>
        <h1 className="font-Poppins-Medium text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-beetxt py-2">
          We Bridge the Gap Between Tech <br />&amp; Design Industries for Seamless <br />Collaboration.
        </h1>
      </div>

      <div className="min-h-[291px] px-6 sm:px-8 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-10 md:gap-10 lg:gap-28 mt-8 md:mt-28 lg:mt-28">
          {CARDS.map(card => (
            <div
              key={card.id}
              className="relative mx-0"
              onMouseEnter={() => setHoveredId(card.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ transform: card.shift ? 'translateY(-80px)' : 'translateY(0)' }}
            >
              <div className="bg-beeblack rounded-3xl px-5 py-10 md:px-5 transition-all duration-500 ease-in-out">
                <div className="flex justify-start mb-4">
                  <img
                    src={hoveredId === card.id ? card.gif : card.still}
                    alt={card.title.join('')}
                    className="transition-all duration-300 w-14"
                  />
                </div>
                <h3 className={`${card.color} text-base xl:text-xl font-Poppins-Medium`}>
                  {card.title[0]}<br />{card.title[1]}
                </h3>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out
                  ${hoveredId === card.id ? 'max-h-28 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <p className="text-sm leading-relaxed text-white/80">{card.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
