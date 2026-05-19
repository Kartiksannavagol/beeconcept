import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';

export default function Hero() {
  return (
    <section
      className="
        relative
        bg-[#EEEDE4]
        w-full
        overflow-hidden

        flex
        justify-between

        min-h-[75vh]
        sm:min-h-screen

        items-start
        sm:items-center

        px-6
        sm:px-10
        md:px-16
        lg:px-24

        pt-28
        sm:pt-20

        pb-6
        sm:pb-0
      "
    >

      {/* =========================
          LEFT CONTENT
      ========================= */}

      <div
        className="
          flex
          flex-col
          z-10
          flex-1

          w-full
          sm:w-auto

          mt-6
          sm:mt-0
        "
      >

        {/* TOP TEXT */}

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="
            text-base
            sm:text-2xl
            md:text-3xl
            lg:text-4xl
            xl:text-5xl

            text-[#181717]

            mb-6
            sm:mb-8

            font-Poppins-Medium

            max-w-[200px]
            sm:max-w-none

            leading-snug
          "
        >
          Hiya, we're Bee concept
        </motion.p>

        {/* HEADING 1 */}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.4,
            duration: 0.6,
          }}
          className="
            text-3xl
            sm:text-5xl
            md:text-6xl
            lg:text-7xl
            xl:text-8xl

            font-Poppins-ExtraBold
            text-[#181717]

            leading-tight
          "
        >
          We Design.
        </motion.h1>

        {/* HEADING 2 */}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.7,
            duration: 0.6,
          }}
          className="
            text-3xl
            sm:text-5xl
            md:text-6xl
            lg:text-7xl
            xl:text-8xl

            font-Poppins-ExtraBold
            text-[#181717]

            leading-tight
          "
        >
          We Develop.
        </motion.h1>

        {/* TYPEWRITER */}

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.0,
            duration: 0.6,
          }}
          className="
            text-3xl
            sm:text-5xl
            md:text-6xl
            lg:text-7xl
            xl:text-8xl

            font-Poppins-ExtraBold
            text-[#181717]

            leading-tight

            flex
            items-center
            gap-2
            sm:gap-4

            min-h-[1.3em]
          "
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

      {/* =========================
          HAND IMAGE
      ========================= */}

      <div
        className="
          flex-shrink-0

          absolute
          right-[-35px]
          bottom-0

          sm:relative
          sm:right-auto
          sm:self-end

          z-[1]
        "
      >
        <img
          src="/assets/hand-C3sN6PB7.png"
          alt="Hand"

          className="
            w-40

            sm:w-64
            md:w-72
            lg:w-80
            xl:w-96

            object-contain
          "
          draggable={false}
        />
      </div>
    </section>
  );
}