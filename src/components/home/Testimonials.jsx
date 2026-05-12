import { useState } from 'react';

const testimonials = [
  {
    image: '/assets/testimonials/client1.jpg',
    name: 'ಶ್ರೀಧರ್ ಬನವಾಸಿ ಬಿ.ಸಿ',
    role: 'ಮುಖ್ಯಸ್ಥರು, ಚಟ್ರಮ ಮೀಡಿಯಾ ಪ್ರೊಡಕ್ಷನ್ಸ್',
    text: 'ಬೀ ಕಾನ್ಸೆಪ್ಟ್, ನಮ್ಮ ಕಲ್ಪನೆಗೆ ರೂಪ ಕೊಡುವ ವಿಶೇಷ ತಂಡ. ನಮ್ಮ ಅವಶ್ಯಕತೆ, ಸೃಜನಶೀಲತೆಗೆ ಅನುಗುಣವಾಗಿ ಉತ್ತಮ ಸೇವೆಯನ್ನು ನೀಡುತ್ತಿದ್ದಾರೆ. ಅವರ ಕ್ರಿಯಾಶೀಲತೆ, ಬದ್ಧತೆಯ ಗುಣಗಳು ನನಗೆ ತುಂಬಾ ಇಷ್ಟವಾಗಿವೆ.',
  },
  {
    image: '/assets/testimonials/client2.jpg',
    name: 'Prakash S Mudulkar',
    role: 'CEO OF STERKROS',
    text: 'Thanks for the impressive Sterkros logo design! It perfectly captures our brand essence with elegance and simplicity. The choice of colors is brilliant, and the scalability and versatility are outstanding.',
  },
  {
    image: '/assets/testimonials/client3.jpg',
    name: 'Sunil D',
    role: 'Founder of Om Enterprise',
    text: 'Well-known trustworthy Advertising agency, More Reliable & Well Service Provider. I Suggest Bee concept For website creation and logo Designs.',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent(c => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="testimonial-section" id="testimonials">
      <div className="testimonial-container">
        <h5>• Client Testimonials &amp; Reviews</h5>
        <h2>
          What our happy clients<br />
          say about us
        </h2>

        <div className="testimonial-box">
          <button className="testimonial-arrow left" onClick={prev}>&#10094;</button>

          <div className="testimonial-tabs">
            {testimonials.map((tm, i) => (
              <div
                key={i}
                className={`testimonial-tab${current === i ? ' active' : ''}`}
                onClick={() => setCurrent(i)}
              >
                <img src={tm.image} alt={tm.name} />
                <div>
                  <h4>{tm.name}</h4>
                  <p>{tm.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="testimonial-content">
            <div className="testimonial-image">
              <img src={t.image} alt={t.name} />
            </div>
            <div className="testimonial-text">
              <span className="quote-mark">❝</span>
              <p>{t.text}</p>
            </div>
          </div>

          <button className="testimonial-arrow right" onClick={next}>&#10095;</button>
        </div>
      </div>
    </section>
  );
}
