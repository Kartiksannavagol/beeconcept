import { useEffect, useRef } from 'react';

const words = ['Innovate.', 'Empower.', 'Inspire.'];

export default function Hero() {
  const wordRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      indexRef.current = (indexRef.current + 1) % words.length;
      if (wordRef.current) {
        wordRef.current.textContent = words[indexRef.current];
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <div className="hero-left">
        <p>Hiya, we're Bee concept</p>
        <h1>
          We Design.<br />
          We Develop.<br />
          We <span ref={wordRef} className="word-anim">Innovate.</span>
          <span className="blink">_</span>
        </h1>
      </div>
      <div className="hero-right">
        <img src="/assets/images/hero/hand.png" alt="Creative hand" />
      </div>
    </section>
  );
}
