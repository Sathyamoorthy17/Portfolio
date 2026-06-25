import { motion } from "framer-motion";

function Articles() {
  const articles = [
    {
      title: "Understanding Java Collections Framework",
      description:
        "A beginner-friendly guide to Lists, Sets, Maps, and their real-world usage.",
      link: "#",
    },
    {
      title: "Getting Started with Spring Boot",
      description:
        "Learn how to build REST APIs using Spring Boot and Maven.",
      link: "#",
    },
    {
      title: "JDBC CRUD Operations Explained",
      description:
        "Step-by-step explanation of Create, Read, Update, and Delete operations using JDBC.",
      link: "#",
    },
  ];

  return (
    <section
      id="articles"
      className="min-h-screen py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Featured Articles
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {articles.map((article, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              className="
                bg-white/5
                backdrop-blur-lg
                border border-cyan-500/20
                rounded-3xl
                p-8
                hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]
                transition-all
              "
            >
              <h3 className="text-2xl font-semibold mb-4">
                {article.title}
              </h3>

              <p className="text-gray-400 mb-6">
                {article.description}
              </p>

              <a
                href={article.link}
                className="text-cyan-400 font-semibold"
              >
                Read More →
              </a>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Articles;