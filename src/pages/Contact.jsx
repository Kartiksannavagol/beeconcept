import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import '../styles/contact.css';
import '../styles/global.css';

const faqs = [
  { q: 'How long does a website project usually take to complete?', a: 'Timelines depend on the spec of the website project, but here are some guidelines. Shopify projects usually take around four weeks. Craft CMS projects usually take a minimum of five weeks. Craft Commerce projects usually take a minimum of eight weeks. Branding projects usually take around four weeks.' },
  { q: 'How much does a website cost?', a: 'Unfortunately, we don\'t have set project prices. Every brief we work on has different requirements which alters the spec of the job.' },
  { q: 'We have a limited budget, will you still work with us?', a: 'We work with a range of clients, from start-up brands to large global organisations.' },
  { q: 'Do you outsource any work?', a: 'The only aspects we outsource are photography, videography and social media campaigns.' },
  { q: 'What services do you offer?', a: 'We offer branding, web design, development, UI/UX, SEO and content strategy.' },
  { q: 'What are your payment terms?', a: 'We usually do 50% upfront, 25% on design sign-off, and 25% on build.' },
  { q: 'How many meetings can we have?', a: 'As many as you want. We guide you through the process and ask for feedback at each stage.' },
  { q: 'Can we arrange a phone call to discuss?', a: 'Yes of course, we can schedule a traditional phone call or zoom meeting.' },
];

export default function Contact() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', company: '', service: '', message: '' });

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    alert('Message sent! We\'ll be in touch soon.');
  };

  return (
    <div className="contact-page">
      <Header />

      <div className="contact-hero">
        <div className="contact-left">
          <h5>• Let's Talk</h5>
          <h1>
            Let's work<br />
            together
          </h1>
        </div>
        <div className="contact-right">
          <video autoPlay muted loop playsInline>
            <source src="/assets/videos/contact.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      <div className="contact-container">
        <div className="contact-detail">
          <h3>Email</h3>
          <a href="mailto:hellobeeconcept@gmail.com">hellobeeconcept@gmail.com</a>
        </div>
        <div className="contact-detail">
          <h3>Phone</h3>
          <a href="tel:6362260862">6362260862</a>
        </div>
        <div className="contact-detail">
          <h3>Website</h3>
          <a href="https://www.beeconcept.in" target="_blank" rel="noreferrer">www.beeconcept.in</a>
        </div>
        <div className="contact-detail">
          <h3>Location</h3>
          <p>Hubli, Karnataka, India</p>
        </div>
      </div>

      <div className="form-section">
        <div className="form-container">
          <div className="form-left">
            <h2>
              Tell us about<br />
              your project
            </h2>
            <p>We'd love to hear about what you're building. Fill out the form and we'll get back to you shortly.</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label>First Name</label>
                <input type="text" name="firstName" value={form.firstName} onChange={handleChange} placeholder="John" />
              </div>
              <div className="form-field">
                <label>Last Name</label>
                <input type="text" name="lastName" value={form.lastName} onChange={handleChange} placeholder="Doe" />
              </div>
              <div className="form-field">
                <label>Email</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@example.com" />
              </div>
              <div className="form-field">
                <label>Phone</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 000 000 0000" />
              </div>
            </div>
            <div className="form-field">
              <label>Company</label>
              <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="Your company name" />
            </div>
            <div className="form-field">
              <label>Service</label>
              <select name="service" value={form.service} onChange={handleChange}>
                <option value="">Select a service</option>
                <option>Branding</option>
                <option>UI/UX Design</option>
                <option>Website Design</option>
                <option>3D Visualization</option>
                <option>Animation</option>
              </select>
            </div>
            <div className="form-field">
              <label>Message</label>
              <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your project..." />
            </div>
            <p className="privacy">By submitting this form I accept the Privacy Policy of this site.</p>
            <button type="submit" className="send-btn">Send message</button>
          </form>
        </div>
      </div>

      <section className="faq-section" id="faq-section">
        <div className="faq-container">
          <div className="faq-left">
            <p className="faq-small">• Anything else?</p>
            <h2>
              The Answers To<br />
              Your Questions.
            </h2>
            <Link to="/#works" className="faq-btn">View our work</Link>
          </div>
          <div className="faq-right">
            {faqs.map((faq, i) => (
              <details key={i} className="faq-item" open={i === 0}>
                <summary>
                  <span>{faq.q}</span>
                  <div className="faq-icon">↗</div>
                </summary>
                <div className="faq-answer">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
