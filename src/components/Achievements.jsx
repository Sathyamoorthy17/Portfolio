import { motion } from "framer-motion";

function Achievements() {
  const achievements = [
  {
    number: "150+",
    title: "DSA Problems Solved",
  },
  {
    number: "3",
    title: "Java Projects",
  },
  {
    number: "2",
    title: "Certifications",
  },
  {
    number: "5+",
    title: "Technologies",
  },
];

  return (
    <section
      id="achievements"
      className="min-h-screen py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Achievements
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              whileHover={{
                scale: 1.08,
              }}
              className="
                bg-white/5
                backdrop-blur-lg
                border border-white/10
                rounded-3xl
                p-8
                text-center
              "
            >
              <h3 className="text-5xl font-bold text-cyan-400">
                {item.number}
              </h3>

              <p className="mt-4 text-gray-300">
                {item.title}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Achievements;