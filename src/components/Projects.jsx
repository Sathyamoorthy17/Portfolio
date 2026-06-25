import { motion } from "framer-motion";

function Projects() {
 const projects = [
  {
    title: "Expense Tracker",
    image: "/projects/expense-tracker.png",
    description:
      "A Java-based Expense Tracker application that helps users manage daily expenses, categorize spending, and track financial records using JDBC and MySQL.",
    tech: ["Java", "JDBC", "MySQL"],
    github:
      "https://github.com/Sathyamoorthy17/ExpenseTracker-Java-JDBC-MySQL",
    demo: "#",
  },

  {
    title: "Student Management System",
    image: "/projects/student-management.png",
    description:
      "A Student Management System built with Java that allows administrators to add, update, delete, and manage student records efficiently.",
    tech: ["Java", "OOP", "Collections"],
    github:
      "https://github.com/Sathyamoorthy17",
    demo: "#",
  },

  {
    title: "Developer Portfolio",
    image: "/projects/portfolio.png",
    description:
      "A modern portfolio website built using React, Tailwind CSS, Framer Motion, and Three.js with smooth animations and responsive design.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    github:
      "https://github.com/Sathyamoorthy17",
    demo: "#",
  },
];

  return (
    <section
      id="projects"
      className="min-h-screen py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
              }}
              className="
                bg-white/5
                backdrop-blur-lg
                border border-white/10
                rounded-3xl
                overflow-hidden
              "
            >

              <div className="h-48 bg-gradient-to-r from-cyan-500 to-purple-500"></div>

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="text-gray-400 mt-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-5">

                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="
                        bg-cyan-500/20
                        text-cyan-400
                        px-3 py-1
                        rounded-full
                        text-sm
                      "
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                <div className="flex gap-3 mt-6">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      bg-cyan-500
                      px-4 py-2
                      rounded-lg
                    "
                  >
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    className="
                      border border-cyan-500
                      px-4 py-2
                      rounded-lg
                    "
                  >
                    Demo
                  </a>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;