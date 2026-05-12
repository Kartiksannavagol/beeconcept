export default function ServicesSection() {
  const cards = [
    {
      gif: '/assets/images/services/card1.gif',
      color: 'purple-card',
      title: 'Creativity With\nPurpose:',
      desc: 'We bring ideas to life, crafting innovative and meaningful narratives that resonate with your audience.',
    },
    {
      gif: '/assets/images/services/card2.gif',
      color: 'red-card',
      title: 'Client-Service\nFocused:',
      desc: 'Your vision is our mission. We partner with you to create strategies that elevate your brand.',
      extra: 'second-card',
    },
    {
      gif: '/assets/images/services/card3.gif',
      color: 'green-card',
      title: 'Commitment to\nExcellence:',
      desc: 'We strive for perfection in every project, ensuring top-notch quality and outstanding results.',
    },
    {
      gif: '/assets/images/services/card4.gif',
      color: 'blue-card',
      title: 'Integrity in\nAction:',
      desc: 'We uphold the highest ethical standards, fostering trust and transparency.',
      extra: 'fourth-card',
    },
  ];

  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <div className="services-top">
          <h5 className="section-tag">• Our Values</h5>
          <h2>
            We Bridge the Gap Between Tech<br />
            &amp; Design Industries for Seamless<br />
            Collaboration.
          </h2>
        </div>
        <div className="services-grid">
          {cards.map((card, i) => (
            <div key={i} className={`service-wrap${card.extra ? ' ' + card.extra : ''}`}>
              <div className={`service-card ${card.color}`}>
                <img src={card.gif} className="service-gif" alt="" />
                <h3>{card.title.split('\n').map((line, j) => (
                  <span key={j}>{line}{j === 0 && <br />}</span>
                ))}</h3>
                <div className="hover-content">
                  <p>{card.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
