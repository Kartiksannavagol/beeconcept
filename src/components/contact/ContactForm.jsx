function ContactForm() {

  return (

    <section className="contact-form-section">

      <div className="contact-form-container">

        <div className="contact-left">

          <h3>
            For general enquiries, please
            <br />
            fill out the form to get in touch.
          </h3>

        </div>

        <form className="contact-form">

          <input type="text" placeholder="Name" />

          <input type="email" placeholder="Email Address" />

          <input type="text" placeholder="Phone" />

          <input
            type="text"
            placeholder="How did you hear about us?"
          />

          <textarea
            placeholder="Tell us about your project"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>

  );

}

export default ContactForm;