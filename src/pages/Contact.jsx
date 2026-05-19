import { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import '../styles/contact.css';
import '../styles/global.css';

// ─── EmailJS config ─────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'service_x5qnw3l';
const EMAILJS_TEMPLATE_ID = 'template_n7aargf';
const EMAILJS_PUBLIC_KEY  = '2FkgeMQoZzWGvqiPB';
// ────────────────────────────────────────────────────────────────

const faqs = [
  { q: 'How long does a website project usually take to complete?', a: 'Timelines depend on the spec of the website project, but here are some guidelines. Shopify projects usually take around four weeks. Craft CMS projects usually take a minimum of five weeks. Craft Commerce projects usually take a minimum of eight weeks. Branding projects usually take around four weeks.' },
  { q: 'How much does a website cost?', a: "Unfortunately, we don't have set project prices. Every brief we work on has different requirements which alters the spec of the job." },
  { q: 'We have a limited budget, will you still work with us?', a: 'We work with a range of clients, from start-up brands to large global organisations.' },
  { q: 'Do you outsource any work?', a: 'The only aspects we outsource are photography, videography and social media campaigns.' },
  { q: 'What services do you offer?', a: 'We offer branding, web design, development, UI/UX, SEO and content strategy.' },
  { q: 'What are your payment terms?', a: 'We usually do 50% upfront, 25% on design sign-off, and 25% on build.' },
  { q: 'How many meetings can we have?', a: 'As many as you want. We guide you through the process and ask for feedback at each stage.' },
  { q: 'Can we arrange a phone call to discuss?', a: 'Yes of course, we can schedule a traditional phone call or zoom meeting.' },
];

const EMPTY_FORM = { name: '', email: '', phone: '', hearAbout: '', message: '', newsletter: false };

export default function Contact() {
  const formRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!window.location.hash) return;
    const id = window.location.hash.replace('#', '');
    const scrollToSection = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else setTimeout(scrollToSection, 300);
    };
    setTimeout(scrollToSection, 700);
  }, []);

  const [form, setForm]       = useState(EMPTY_FORM);
  const [errors, setErrors]   = useState({});
  const [status, setStatus]   = useState('idle');
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    setForm((f) => ({ ...f, [name]: val }));
    if (touched[name]) validate({ ...form, [name]: val });
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    validate(form);
  };

  const validate = (data) => {
    const errs = {};
    if (!data.name.trim())  errs.name    = 'Name is required.';
    if (!data.email.trim()) errs.email   = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = 'Please enter a valid email.';
    if (!data.message.trim()) errs.message = 'Message is required.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (!validate(form)) return;
    setStatus('sending');
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, { publicKey: EMAILJS_PUBLIC_KEY });
      setStatus('success');
      setForm(EMPTY_FORM);
      setTouched({});
      setErrors({});
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
  };

  const fieldError = (name) => touched[name] && errors[name];

  return (
    <div className="contact-page">
      <Header />

      {/* ── HERO ── */}
      <div className="contact-hero">

        {/* Left: label + big title */}
        <div className="contact-left">
          <p className="contact-label">• Contact</p>
          <h1 className="contact-title">
            <span className="contact-title-line">It's nice to</span>
            <span className="contact-title-row">
              meet ya
              <span className="hero-arrow-circle">
                {/* ↘ down-right diagonal arrow */}
                <svg viewBox="0 0 24 24">
                  <line x1="7" y1="7" x2="17" y2="17" />
                  <polyline points="7 17 17 17 17 7" />
                </svg>
              </span>
            </span>
          </h1>
        </div>

        {/* Right: phone mockup video/image — top-right, compact */}
        <div className="contact-right">
          <video
            className="contact-hero-media"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/assets/videos/contact.mp4" type="video/mp4" />
          </video>
        </div>

      </div>

      {/* Thin divider */}
      <hr className="contact-divider" />

      {/* ── FORM SECTION ── */}
      <div className="form-section">
        <div className="form-container">

          {/* Left: description */}
          <div className="form-left">
            <p>
              For general enquiries, please<br />
              fill out the form to get in touch.
            </p>
            <div className="form-left-link">
              <span>Hate contact forms?</span>
              <a href="https://www.beeconcept.in" target="_blank" rel="noreferrer">
                www.beeconcept.in
              </a>
            </div>
          </div>

          {/* Right: form */}
          <div>
            {status === 'success' && (
              <div className="form-banner form-banner--success">
                ✓ Message sent! We'll be in touch soon.
              </div>
            )}
            {status === 'error' && (
              <div className="form-banner form-banner--error">
                Something went wrong. Please try again or email us directly.
              </div>
            )}

            {status !== 'success' && (
              <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>

                <div className="form-grid-2">
                  <div className="form-field">
                    <input
                      type="text" name="name" value={form.name}
                      onChange={handleChange} onBlur={handleBlur}
                      placeholder="Name"
                      aria-invalid={!!fieldError('name')}
                    />
                    {fieldError('name') && <span className="field-error">{errors.name}</span>}
                  </div>

                  <div className="form-field">
                    <input
                      type="email" name="email" value={form.email}
                      onChange={handleChange} onBlur={handleBlur}
                      placeholder="Email Address"
                      aria-invalid={!!fieldError('email')}
                    />
                    {fieldError('email') && <span className="field-error">{errors.email}</span>}
                  </div>

                  <div className="form-field">
                    <input
                      type="tel" name="phone" value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone (Optional)"
                    />
                  </div>

                  <div className="form-field">
                    <input
                      type="text" name="hearAbout" value={form.hearAbout}
                      onChange={handleChange}
                      placeholder="How did you hear about us ?"
                    />
                  </div>
                </div>

                <div className="form-field">
                  <textarea
                    name="message" value={form.message}
                    onChange={handleChange} onBlur={handleBlur}
                    placeholder="Tell us about your project"
                    aria-invalid={!!fieldError('message')}
                  />
                  {fieldError('message') && <span className="field-error">{errors.message}</span>}
                </div>

                <label className="checkbox-row">
                  <input
                    type="checkbox" name="newsletter"
                    checked={form.newsletter} onChange={handleChange}
                  />
                  <span>Subscribe to our newsletter for all the latest Shape gossip!</span>
                </label>

                <p className="privacy-text">
                  By submitting this form I accept the Privacy Policy of this site.
                </p>

                <button type="submit" className="send-btn" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>

              </form>
            )}
          </div>

        </div>
      </div>

      {/* ── FAQ SECTION ── */}
      <div className="faq-section">
        <p className="faq-label">• Anything else?</p>
        <div className="faq-container">

          <div className="faq-left">
            <h2>
              The Answers To<br />
              Your Questions.
            </h2>
            <a href="/#work" className="faq-btn">View our work</a>
          </div>

          <div className="faq-right">
            {faqs.map((faq, i) => (
              <details key={i} className="faq-item">
                <summary>
                  <span>{faq.q}</span>
                  <span className="faq-icon">↗</span>
                </summary>
                <div className="faq-answer">{faq.a}</div>
              </details>
            ))}
          </div>

        </div>
      </div>

      

      <Footer />
    </div>
  );
}
