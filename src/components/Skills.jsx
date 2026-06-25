import { motion } from "framer-motion";
import { fadeUp } from "../utils/animations";
import {
  FaJava,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiMysql,
  SiPostman,
} from "react-icons/si";

function Skills() {
 const skills = [
  {
    name: "Java",
    icon: <FaJava size={50} />,
  },
  {
    name: "Spring Boot",
    icon: <SiSpringboot size={50} />,
  },
  {
    name: "MySQL",
    icon: <SiMysql size={50} />,
  },
  {
    name: "Git",
    icon: <FaGitAlt size={50} />,
  },
  {
    name: "Postman",
    icon: <SiPostman size={50} />,
  },
  {
    name: "REST API",
    icon: "🔗",
  },
];
  return (
    <section
      id="skills"
      className="min-h-screen py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  className="text-5xl font-bold text-center mb-16"
>
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">

          {skills.map((skill, index) => (
            <motion.div
  key={skill.name}
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  whileHover={{ scale: 1.08 }}
  className="
    bg-white/5
    backdrop-blur-lg
    border border-white/10
    rounded-3xl
    p-8
    text-center
    cursor-pointer
  "
>
              <div className="flex justify-center text-cyan-400">
                {skill.icon}
              </div>

              <h3 className="text-xl font-semibold mt-5">
                {skill.name}
              </h3>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;