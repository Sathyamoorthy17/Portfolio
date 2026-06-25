import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="
        fixed top-0 left-0 w-full
        backdrop-blur-xl
        bg-black/20
        border-b border-white/10
        z-50
      "
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-cyan-400 cursor-pointer">
          Sathyamoorthy
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium">

          <li>
            <a
              href="#about"
              className="hover:text-cyan-400 transition"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="hover:text-cyan-400 transition"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="hover:text-cyan-400 transition"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#achievements"
              className="hover:text-cyan-400 transition"
            >
              Achievements
            </a>
          </li>

          <li>
            <a
              href="#articles"
              className="hover:text-cyan-400 transition"
            >
              Articles
            </a>
          </li>

          <li>
            <a
              href="#resume"
              className="hover:text-cyan-400 transition"
            >
              Resume
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-cyan-400 transition"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="
            md:hidden
            bg-black/90
            backdrop-blur-xl
            border-t border-white/10
          "
        >
          <ul className="flex flex-col items-center gap-6 py-8">

            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#achievements">Achievements</a></li>
            <li><a href="#articles">Articles</a></li>
            <li><a href="#resume">Resume</a></li>
            <li><a href="#contact">Contact</a></li>

          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;