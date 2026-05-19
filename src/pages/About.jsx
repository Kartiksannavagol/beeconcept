import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import { Link, useNavigate } from 'react-router-dom';
import { useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function About() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const navigate = useNavigate();

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <div className="bg-beebg min-h-screen pt-20 flex flex-col font-Poppins-Regular">
      <Header isLoading={false} />

      <main className="flex-grow text-white px-6 sm:px-8 md:px-16 lg:px-24 py-5 md:py-8 lg:py-10 xl:py-14">

        {/* Hero */}
        <div className="flex flex-col lg:flex-row gap-12">

          <div className="lg:w-3/5 pr-0 lg:pr-20 flex flex-col relative">

            <h2 className="text-2xl md:text-5xl lg:text-5xl font-Poppins-Medium mb-8 lg:mb-12">
              We blend creativity with strategy to deliver standout designs
              that inspire and achieve remarkable results
            </h2>

            <p className="text-gray-400 text-base lg:text-xl font-Poppins-Regular">
              We are a Branding, Web Design Agency based in Hubli specializing
              in UI/UX and Web Development.
            </p>

            <p className="text-gray-400 text-base lg:text-xl mt-4 font-Poppins-Regular">
              With over 8 years of experience, Bee Concept is an energetic,
              fresh and vibrant team offering creative talent and industry
              knowledge.
            </p>

            <p className="text-gray-400 text-base lg:text-xl mt-4 font-Poppins-Regular">
              As passionate storytellers, we blend design and strategy to
              accelerate brands across diverse industries. With a fresh
              perspective and a deep love for our craft, we turn ideas into
              impactful narratives that truly resonate.
            </p>

          </div>

          <div className="lg:w-[36%] mb-6">

            <img
              src="/assets/about_1-t-wq9bt3.png"
              alt="About Bee Concept"
              className="shadow-lg w-full"
            />

          </div>

        </div>

        {/* About video */}
        <div className="mt-12 relative">

          <video
            ref={videoRef}
            src="/assets/About_us-DNrXJmwQ.mp4"
            className="w-full aspect-video object-cover shadow-lg"
            autoPlay
            muted={isMuted}
            loop
            playsInline
          />

          {/* Sound Button */}
          <button
            onClick={toggleSound}
            className="absolute bottom-5 right-5 z-20 bg-black/40 backdrop-blur-md p-3 rounded-full text-white hover:bg-black/60 transition duration-300"
          >
            {isMuted ? <VolumeX size={30} /> : <Volume2 size={30} />}
          </button>

        </div>

        {/* Studio section */}
        <div className="flex flex-col lg:flex-row gap-12 mt-12 items-start">

          <div className="lg:w-1/2">

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-Poppins-Regular">
              Bee Concept Studio
            </h1>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-Poppins-Regular mb-4">
              • Location
            </h1>

            <p className="text-white text-base lg:text-xl mb-4">
              We inform you soon
            </p>

            <p className="text-white text-base lg:text-xl font-Poppins-SemiBold mb-4">
              Studio Address
            </p>

            <p className="text-white text-base lg:text-xl">
              We inform you soon
            </p>

            <button
              onClick={() => {
                navigate('/contact');

                setTimeout(() => {
                  window.scrollTo({
                    top: 0,
                    behavior: 'smooth',
                  });
                }, 100);
              }}
              className="inline-block mt-6 bg-yellow-500 text-black font-Poppins-Regular px-6 py-3 rounded-full hover:bg-yellow-400 transition-all duration-300 ease-in-out"
            >
              Get Directions
            </button>

          </div>

          <div className="lg:w-1/2 py-4 md:py-0">

            <img
              src="/assets/about_2-ChOW5D_z.png"
              alt="Studio"
              className="shadow-lg w-full"
            />

          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}