import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import CodingProfiles from "./components/CodingProfiles";
import Articles from "./components/Articles";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SocialDock from "./components/SocialDock";
import Particles from "./components/Particles";
import SectionDivider from "./components/SectionDivider";
import ScrollProgress from "./components/ScrollProgress";
import TechSphere from "./scenes/TechSphere";

function App() {
  return (
    <>
      {/* Aurora Background */}
      <div className="fixed inset-0 -z-20 overflow-hidden">

        <div
          className="
            absolute
            w-[700px]
            h-[700px]
            bg-cyan-500
            rounded-full
            blur-[250px]
            opacity-20
            top-0
            left-0
            animate-pulse
          "
        />

        <div
          className="
            absolute
            w-[700px]
            h-[700px]
            bg-purple-500
            rounded-full
            blur-[250px]
            opacity-20
            bottom-0
            right-0
            animate-pulse
          "
        />

      </div>

      {/* Effects */}
      <Particles />
      <ScrollProgress />

      {/* Navigation */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* 3D Tech Sphere */}
      <TechSphere />

      <SectionDivider />

      {/* About */}
      <About />

      <SectionDivider />

      {/* Skills */}
      <Skills />

      <SectionDivider />

      {/* Projects */}
      <Projects />

      <SectionDivider />

      {/* Achievements */}
      <Achievements />

      <SectionDivider />

      {/* Coding Profiles */}
      <CodingProfiles />

      <SectionDivider />

      {/* Articles */}
      <Articles />

      <SectionDivider />

      {/* Resume */}
      <Resume />

      <SectionDivider />

      {/* Contact */}
      <Contact />

      {/* Floating Social Icons */}
      <SocialDock />

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;