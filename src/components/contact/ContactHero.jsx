function ContactHero() {

  return (

    <section className="contact-hero">

      <div className="contact-left">

        <p>• Contact</p>

        <h1>
          It's nice to
          <br />
          meet ya
          <span>↘</span>
        </h1>

      </div>

      <div className="contact-right">

        <video
          autoPlay
          muted
          loop
          playsInline
        >
          <source
            src="/assets/videos/contact/contact-video.mp4"
            type="video/mp4"
          />
        </video>

      </div>

    </section>

  );

}

export default ContactHero;