import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import {
  SiLeetcode,
  SiCodechef,
} from "react-icons/si";

function CodingProfiles() {
  const profiles = [
    {
      name: "GitHub",
      icon: <FaGithub size={50} />,
      link: "https://github.com/Sathyamoorthy17",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin size={50} />,
      link: "https://www.linkedin.com/in/sathya-moorthy-p/",
    },
    {
      name: "LeetCode",
      icon: <SiLeetcode size={50} />,
      link: "https://leetcode.com/u/Sathyamoorthy_p/",
    },
    {
      name: "CodeChef",
      icon: <SiCodechef size={50} />,
      link: "https://www.codechef.com/users/sathya_17",
    },
  ];

  return (
    <section
      id="profiles"
      className="min-h-screen py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Coding Profiles
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {profiles.map((profile) => (
            <motion.a
              key={profile.name}
              href={profile.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{
                scale: 1.08,
                rotateY: 10,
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
              <div className="flex justify-center text-cyan-400">
                {profile.icon}
              </div>

              <h3 className="mt-5 text-xl font-semibold">
                {profile.name}
              </h3>
            </motion.a>
          ))}

        </div>

      </div>
    </section>
  );
}

export default CodingProfiles;