import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import { Link } from 'react-router-dom';

export default function Team() {
  return (
    <div className="bg-beebg min-h-screen pt-20 flex flex-col items-center justify-center text-white text-center px-6 font-Poppins-Regular">
      <Header isLoading={false} />
      <h1 className="text-4xl font-bold mt-6">We Are Building Our Team!</h1>
      <p className="text-gray-400 mt-4 max-w-xl text-lg">
        Our team is growing and evolving. We're working behind the scenes to bring something great. Stay tuned!
      </p>
      <Link
        to="/"
        className="mt-8 bg-yellow-500 text-black font-Poppins-Medium px-8 py-3 rounded-full hover:bg-yellow-400 transition-all duration-300"
      >
        Back to homepage
      </Link>
      <Footer />
    </div>
  );
}
