import { motion } from "framer-motion";

function Resume() {
  return (
    <section
      id="resume"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="
          max-w-3xl
          w-full
          bg-white/5
          backdrop-blur-lg
          border border-white/10
          rounded-3xl
          p-12
          text-center
        "
      >
        <h2 className="text-5xl font-bold mb-6">
          Resume
        </h2>

        <p className="text-gray-400 mb-8">
          Download my latest resume and explore my
          experience, skills, and projects.
        </p>

        <a
          href="/resume.pdf"
          download
          className="
            bg-cyan-500
            px-8
            py-4
            rounded-xl
            font-semibold
            hover:scale-105
            transition
          "
        >
          Download Resume
        </a>
      </motion.div>
    </section>
  );
}

export default Resume;