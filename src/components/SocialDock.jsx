import { motion } from "framer-motion";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

function SocialDock() {
  const socials = [
    {
      icon: <FaGithub size={24} />,
      link: "https://github.com/Sathyamoorthy17",
    },
    {
      icon: <FaLinkedin size={24} />,
      link: "https://www.linkedin.com/in/sathya-moorthy-p/",
    },
    {
      icon: <FaInstagram size={24} />,
      link: "https://www.instagram.com/sathyamoorthy_17/",
    },
    {
      icon: <FaYoutube size={24} />,
      link: "https://www.youtube.com/@Sathyamoorthy-l4e",
    },
    {
  icon: <MdEmail size={24} />,
  link: "https://mail.google.com/mail/?view=cm&fs=1&to=sathyamoorthyinfotech@gmail.com",
}cd,
  ];

  return (
    <div
      className="
        fixed
        left-5
        top-1/2
        -translate-y-1/2
        z-50
        hidden md:flex
        flex-col
        gap-4
      "
    >
      {socials.map((social, index) => (
  <motion.a
    key={index}
    href={social.link}
    target={
      social.link.startsWith("mailto:")
        ? "_self"
        : "_blank"
    }
    rel="noreferrer"
    whileHover={{
      scale: 1.2,
      x: 10,
    }}
          className="
            bg-white/10
            backdrop-blur-lg
            border border-white/10
            p-4
            rounded-full
            text-cyan-400
            hover:shadow-[0_0_25px_rgba(34,211,238,0.8)]
            transition
          "
        >
          {social.icon}
        </motion.a>
      ))}
    </div>
  );
}

export default SocialDock;