import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      className="
        border-t border-white/10
        bg-black/30
        backdrop-blur-xl
        py-10
        px-6
      "
    >
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Name */}
          <div>
            <h2 className="text-2xl font-bold text-cyan-400">
              Sathyamoorthy
            </h2>

            <p className="text-gray-400 mt-2">
              Java Backend Developer
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex gap-6 text-gray-300">

            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>

          </div>

          {/* Social Icons */}
          <div className="flex gap-5 text-xl">

            <a
              href="https://github.com/Sathyamoorthy17"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/YOUR_LINKEDIN_USERNAME"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://instagram.com/YOUR_INSTAGRAM_USERNAME"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaInstagram />
            </a>

            <a
              href="https://youtube.com/@YOUR_CHANNEL"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaYoutube />
            </a>

          </div>

        </div>

        <div className="text-center text-gray-500 mt-10">
          © {new Date().getFullYear()} Sathyamoorthy. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;