import { Link } from 'react-router-dom';

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-left">
        <span className="section-tag">• Our Story</span>
        <h2>
          Brief about<br />
          work culture
        </h2>
        <p>
          At BEE creative, we believe in the power of transformation.
          Just like how a bee collects nectar from flowers and turns it
          into golden honey, we gather ideas, insights, and goals from
          our clients and craft them into compelling, impactful narratives.
        </p>
        <p>
          We take pride in our collaborative approach, working hand-in-hand
          with clients to understand their unique needs. Whether it's a
          brand-new campaign or a fresh perspective on an established
          identity, BEE creative is here to turn your vision into reality.
        </p>
        <Link to="/about" className="about-btn">About Us</Link>
      </div>
      <div className="about-right">
        <img src="/assets/images/about/about-bee.png" alt="Bee" />
      </div>
    </section>
  );
}
