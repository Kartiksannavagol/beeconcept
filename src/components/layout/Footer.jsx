import { Link, useNavigate } from 'react-router-dom';

export default function Footer() {
  const navigate = useNavigate();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const goToPageTop = (path) => {
  navigate(path);

  setTimeout(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, 100);
};
  const hashNav = (e, path) => {
    e.preventDefault();
    const [route, hash] = path.split('#');
    if (hash) {
      if (window.location.pathname !== (route || '/')) {
        navigate(route || '/');
        setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 400);
      } else {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(path);
    }
  };

  return (
    <div>
      {/* Back to top */}
      <div className="bg-beebg px-6 sm:px-8 md:px-16 lg:px-24 py-4">
        <div className="flex items-center justify-end py-10">
          <h2 className="text-beetxt text-sm md:text-lg lg:text-xl font-Poppins-Medium mt-2 px-2 md:px-4">
            I've gone too far, send me back up
          </h2>
          <button onClick={scrollTop}>
            <img
              className="w-10 lg:w-12 hover:opacity-60 duration-500"
              src="/assets/gotop-C3isNKVw.png"
              alt="Back to top"
            />
          </button>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 gap-8 md:flex px-6 md:px-2 justify-between">
          {/* CTA */}
          <div>
            <h1 className="font-Poppins-Medium text-base sm:text-lg md:text-3xl lg:text-5xl text-beetxt">
              Do you like <br />what you see?
            </h1>
            <button className="bg-yellow-500 text-[10px] md:text-sm xl:text-base text-black font-Poppins-Regular
              px-2 md:py-2 md:px-5 xl:px-8 py-1 xl:py-3 rounded-full hover:bg-yellow-400
              lg:mt-6 md:mt-4 mt-2 transition-all duration-300 ease-in-out transform hover:scale-105">
              <a
  href="https://api.whatsapp.com/send/?phone=6362260862&text&type=phone_number&app_absent=0"
  target="_blank"
  rel="noopener noreferrer"
>
                Chat with Us
              </a>
            </button>
          </div>

          {/* Learn */}
          <div>
            <ul className="font-Poppins-Regular text-sm sm:text-base md:text-lg lg:text-xl text-[#595959]">
              <li className="font-Poppins-SemiBold text-beeyellow">Learn</li>
              <br />
              <li>
  <button
    onClick={() => goToPageTop('/about')}
    className="hover:text-beetxt duration-200"
  >
    About Us
  </button>
</li>
              <li>
  <button
    onClick={() => {

      // If already on Home page
      if (window.location.pathname === '/') {

        const cultureSection = document.getElementById('culture');

        if (cultureSection) {
          cultureSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }

      } else {

        // From other pages
        navigate('/#culture');

      }
    }}
    className="hover:text-beetxt duration-200"
  >
    Our Culture
  </button>
</li>
              <li><Link to="/team" className="hover:text-beetxt duration-200">Our Team</Link></li>
              <li>
  <button
    onClick={() => {

      // If already on Home page
      if (window.location.pathname === '/') {

        const valuesSection = document.getElementById('values');

        if (valuesSection) {
          valuesSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }

      } else {

        // From other pages
        navigate('/#values');

      }
    }}
    className="hover:text-beetxt duration-200"
  >
    Company Values
  </button>
</li>
              <li>
  <button
    onClick={() => {

      // If already on Contact page
      if (window.location.pathname === '/contact') {

        const faqSection = document.getElementById('faqs');

        if (faqSection) {
          faqSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }

      } else {

        // From other pages
        navigate('/contact#faqs');

      }
    }}
    className="hover:text-beetxt duration-200"
  >
    FAQ's
  </button>
</li>
              <li>
  <button
    onClick={() => {

      // If already on Home page
      if (window.location.pathname === '/') {

        const testimonials = document.getElementById('testimonials');

        if (testimonials) {
          testimonials.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }

      } else {

        // From other pages
        navigate('/#testimonials');

      }
    }}
    className="hover:text-beetxt duration-200"
  >
    Testimonials
  </button>
</li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <ul className="font-Poppins-Regular text-sm sm:text-base md:text-lg lg:text-xl text-[#595959]">
              <li className="font-Poppins-SemiBold text-beeyellow">Explore</li>
              <br />
              <li><a href="/" className="hover:text-beetxt duration-200">Home</a></li>
              <li>
  <a
    href="/#work"
    onClick={(e) => {
      e.preventDefault();

      if (window.location.pathname !== '/') {
        navigate('/#work');
      } else {
        const workSection = document.getElementById('work');

        if (workSection) {
          workSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      }
    }}
    className="hover:text-beetxt duration-200"
  >
    Works
  </a>
</li>
              <li>
  <button
    onClick={() => {

      // If already on home page
      if (window.location.pathname === '/') {

        const clients = document.getElementById('clients');

        if (clients) {
          clients.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }

      } else {

        // From other pages
        navigate('/#clients');

      }
    }}
    className="hover:text-beetxt duration-200"
  >
    Clients
  </button>
</li>
              <li>
  <button
    onClick={() => goToPageTop('/service')}
    className="hover:text-beetxt duration-200"
  >
    Services
  </button>
</li>
            </ul>
          </div>

          {/* Get in touch */}
          <div>
            <ul className="font-Poppins-Regular text-sm sm:text-base md:text-lg lg:text-xl text-beetxt">
              <li className="font-Poppins-SemiBold text-beeyellow">Get In Touch</li>
              <br />
              <li>6362260862</li>
              <li className="text-[8px] 1xs:text-[11px] sm:text-base md:text-lg lg:text-xl">
                hellobeeconcept@gmail.com
              </li>
              <li>
                <a
                  href="https://www.beeconcept.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 underline transition-colors duration-300 hover:text-yellow-300"
                >
                  www.beeconcept.in
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Crafting since 2023 */}
      <div className="bg-beebg w-full overflow-hidden py-4 md:py-8">
        <h2
          className="font-Poppins-SemiBold text-[#2a2a2a] select-none whitespace-nowrap leading-none tracking-tight text-center"
          style={{ fontSize: 'clamp(2rem, 9.5vw, 10rem)' }}
        >
          Crafting since 2023
        </h2>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#0F0F0F]">
        <div className="flex items-center justify-between mx-2 px-8 md:px-16 lg:px-24 py-5">
          <img className="w-16 sm:w-24 lg:w-32" src="/assets/logo1-DYUPcg92.png" alt="BeeConcept" />
          <p className="font-Poppins-Regular text-[#595959] text-xs md:text-sm">
            Copyright 2023 © All rights Reserved. Design by Bee concept
          </p>
        </div>
      </div>
    </div>
  );
}