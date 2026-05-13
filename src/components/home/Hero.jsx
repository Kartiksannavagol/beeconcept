import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';

export default function Hero() {
  return (
    <section className="relative bg-[#EEEDE4] w-full overflow-hidden flex items-center justify-between min-h-screen px-6 sm:px-10 md:px-16 lg:px-24 pt-20">
      {/* Left: text content */}
      <div className="flex flex-col z-10 flex-1">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-base sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-[#181717] my-4 font-Poppins-Medium"
        >
          Hiya, we're Bee concept
        </motion.p>

        {['We Design.', 'We Develop.'].map((line, i) => (
          <motion.h1
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.3, duration: 0.6 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-Poppins-ExtraBold text-[#181717] leading-tight"
          >
            {line}
          </motion.h1>
        ))}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-Poppins-ExtraBold text-[#181717] leading-tight flex items-center gap-4"
        >
          We&nbsp;
          <span className="text-[#FFC80A]">
            <Typewriter
              options={{
                strings: ['Inspire.', 'Innovate.', 'Empower.'],
                autoStart: true,
                loop: true,
                cursor: '_',
                delay: 120,
                deleteSpeed: 80,
              }}
            />
          </span>
        </motion.h1>
      </div>

      {/* Right: hand image */}
      <div className="flex-shrink-0 self-end">
        <img
          src="/assets/hand-C3sN6PB7.png"
          alt=""
          className="w-48 sm:w-64 md:w-72 lg:w-80 xl:w-96 object-contain"
        />
      </div>
    </section>
  );
}
