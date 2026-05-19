import { Link } from 'react-router-dom';



export default function AboutSection() {
  return (
    <section className="bg-beebg" id="culture">
      <div className="w-auto h-full md:flex flex-row">
        <div className="md:w-[55%]">
          <div className="mx-6 md:mx-16 lg:mx-24 py-5 md:my-16">
            <h1 className="font-Poppins-Regular text-2xl md:text-3xl xl:text-4xl text-beetxt py-2 md:py-6">
              • Our Story
            </h1>
            <h1 className="font-Poppins-Medium text-4xl md:text-5xl xl:text-6xl text-beetxt py-2">
              Brief about <br /> work culture
            </h1>
            <p className="font-Poppins-Regular text-sm md:text-base lg:text-lg xl:text-xl text-beetxt py-2 md:py-6">
              At BEE creative, we believe in the power of transformation. Just like how a bee
              collects nectar from flowers and turns it into golden honey, we gather ideas,
              insights, and goals from our clients and craft them into compelling, impactful
              narratives.
            </p>
            <p className="font-Poppins-Regular text-sm md:text-base xl:text-xl text-beetxt">
              We take pride in our collaborative approach, working hand-in-hand with clients to
              understand their unique needs. Whether it's a brand-new campaign or a fresh
              perspective on an established identity, BEE creative is here to turn your vision
              into reality.
            </p>
            <div className="my-8">
              <Link
                to="/about"
                className="inline-block bg-yellow-500 text-[10px] md:text-sm xl:text-base text-black
                  font-Poppins-Regular px-4 py-2 md:px-6 md:py-3 rounded-full hover:bg-yellow-400
                  transition-all duration-300 ease-in-out transform hover:scale-105"
              >
                About Us
              </Link>
            </div>
          </div>
        </div>

        <div className="w-full md:w-[45%]">
          <img
            src="/assets/home1-DuxIdUgA.png"
            alt="About Bee Concept"
            className="w-full md:h-full md:object-cover"
          />
        </div>
      </div>
    </section>
  );
}
