import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import HeroCanvas from "../scenes/HeroCanvas";

import { FaJava } from "react-icons/fa";
import {
  SiSpringboot,
  SiMysql,
  SiPostman,
} from "react-icons/si";

function Hero() {
  return (
    <section className="h-screen flex items-center justify-center relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-cyan-500 rounded-full blur-[150px] opacity-20 top-10 left-10"></div>

      <div className="absolute w-96 h-96 bg-purple-500 rounded-full blur-[150px] opacity-20 bottom-10 right-10"></div>

      {/* Floating Tech Icons */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute top-32 left-20 text-cyan-400 hidden md:block"
      >
        <FaJava size={60} />
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute top-40 right-20 text-green-400 hidden md:block"
      >
        <SiSpringboot size={60} />
      </motion.div>

      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute bottom-40 left-32 text-blue-400 hidden md:block"
      >
        <SiMysql size={60} />
      </motion.div>

      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute bottom-32 right-32 text-orange-400 hidden md:block"
      >
        <SiPostman size={60} />
      </motion.div>

      {/* 3D Background */}
      <div className="absolute inset-0">
        <HeroCanvas />
      </div>

      {/* Hero Content */}
      <motion.div
        className="text-center z-10 relative px-6"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <p className="text-cyan-400 text-xl mb-4">
          Hello, I'm
        </p>

        <h1 className="text-6xl md:text-8xl font-bold">
          SATHYAMOORTHY
        </h1>

        <div className="mt-6 text-2xl md:text-4xl text-gray-300">
          <TypeAnimation
            sequence={[
              "Java Developer",
              2000,
              "Backend Developer",
              2000,
              "Spring Boot Developer",
              2000,
              "Problem Solver",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>

        <p className="max-w-2xl mx-auto mt-8 text-gray-400 text-lg">
          Aspiring Java Backend Developer passionate about
          building scalable backend applications using Java,
          Spring Boot, MySQL, and modern development tools.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap gap-5 justify-center">

          <a
            href="#projects"
            className="
              bg-cyan-500
              px-8
              py-4
              rounded-xl
              font-semibold
              hover:scale-110
              transition
            "
          >
            View Projects
          </a>

          <a
            href="/resume.pdf"
            download
            className="
              border
              border-cyan-500
              px-8
              py-4
              rounded-xl
              font-semibold
              hover:bg-cyan-500
              hover:text-black
              transition
            "
          >
            Download Resume
          </a>

        </div>

        {/* Quick Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">

          <div>
            <h3 className="text-3xl font-bold text-cyan-400">
              2+
            </h3>
            <p className="text-gray-400">
              Projects
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-cyan-400">
              100+
            </h3>
            <p className="text-gray-400">
              DSA Problems
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-cyan-400">
              5+
            </h3>
            <p className="text-gray-400">
              Technologies
            </p>
          </div>

        </div>

      </motion.div>

    </section>
  );
}

export default Hero;