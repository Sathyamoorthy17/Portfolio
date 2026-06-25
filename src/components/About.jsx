import { motion } from "framer-motion";
import { fadeUp } from "../utils/animations";

function About() {
  const journey = [
    {
      year: "2023",
      title: "Started Programming",
      description:
        "Began learning programming fundamentals, problem solving, and object-oriented programming concepts.",
    },
    {
      year: "2024",
      title: "Java Development",
      description:
        "Focused on Core Java, Collections Framework, Exception Handling, JDBC, and Database Management.",
    },
    {
      year: "2025",
      title: "Project Development",
      description:
        "Built real-world projects including Expense Tracker and Student Management System using Java and MySQL.",
    },
    {
      year: "2026",
      title: "Career Preparation",
      description:
        "Strengthening Spring Boot, REST APIs, Data Structures & Algorithms, and preparing for Java Backend Developer roles.",
    },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-10"
        >
          About Me
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="
            text-center
            text-xl
            text-gray-300
            max-w-4xl
            mx-auto
            leading-9
          "
        >
          Aspiring Java Backend Developer with hands-on experience in
          Java, JDBC, MySQL, and Spring Boot fundamentals. Passionate
          about building scalable backend applications, designing REST
          APIs, and solving real-world problems through software
          development. Built projects such as Expense Tracker and
          Student Management System while continuously improving Data
          Structures & Algorithms and backend development skills.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 mt-16">
          {journey.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              className="
                bg-white/5
                backdrop-blur-lg
                border
                border-cyan-500/20
                rounded-3xl
                p-8
                hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]
                transition-all
                duration-500
              "
            >
              <h3 className="text-cyan-400 text-3xl font-bold">
                {item.year}
              </h3>

              <h4 className="text-xl font-semibold mt-3">
                {item.title}
              </h4>

              <p className="text-gray-400 mt-4 leading-7">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;