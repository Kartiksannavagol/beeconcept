import { Link, useNavigate } from 'react-router-dom';

export default function Footer() {
  const navigate = useNavigate();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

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
              <a href="https://wa.me/6362260862" target="_blank" rel="noopener noreferrer">
                Chat with Us
              </a>
            </button>
          </div>

          {/* Learn */}
          <div>
            <ul className="font-Poppins-Regular text-sm sm:text-base md:text-lg lg:text-xl text-[#595959]">
              <li className="font-Poppins-SemiBold text-beeyellow">Learn</li>
              <br />
              <li><Link to="/about" className="hover:text-beetxt duration-200">About Us</Link></li>
              <li><a href="/#culture" onClick={e => hashNav(e, '/#culture')} className="hover:text-beetxt duration-200">Our Culture</a></li>
              <li><Link to="/team" className="hover:text-beetxt duration-200">Our Team</Link></li>
              <li><a href="/#values" onClick={e => hashNav(e, '/#values')} className="hover:text-beetxt duration-200">Company Values</a></li>
              <li><Link to="/contact#faqs" className="hover:text-beetxt duration-200">FAQ's</Link></li>
              <li><a href="/#testimonials" onClick={e => hashNav(e, '/#testimonials')} className="hover:text-beetxt duration-200">Testimonials</a></li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <ul className="font-Poppins-Regular text-sm sm:text-base md:text-lg lg:text-xl text-[#595959]">
              <li className="font-Poppins-SemiBold text-beeyellow">Explore</li>
              <br />
              <li><a href="/" className="hover:text-beetxt duration-200">Home</a></li>
              <li><a href="/#work" onClick={e => hashNav(e, '/#work')} className="hover:text-beetxt duration-200">Works</a></li>
              <li><a href="/#clients" onClick={e => hashNav(e, '/#clients')} className="hover:text-beetxt duration-200">Clients</a></li>
              <li><Link to="/service" className="hover:text-beetxt duration-200">Services</Link></li>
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
