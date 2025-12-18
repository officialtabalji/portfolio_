import { motion } from "framer-motion";
import Scene from "./components/canvas/Scene";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import { Menu, X } from "lucide-react";
import Leadership from "./components/Leadership";
import { useState } from "react";

// Components
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full p-6 z-50 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-electric-blue to-neon-mint cursor-pointer">
          Shreya<span className="text-white">.dev</span>
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
          <a href="#about" className="hover:text-electric-blue transition-colors">About</a>
          <a href="#skills" className="hover:text-electric-blue transition-colors">Skills</a>
          <a href="#projects" className="hover:text-electric-blue transition-colors">Projects</a>
          <a href="#achievements" className="hover:text-electric-blue transition-colors">Awards</a>
          <a href="#contact" className="hover:text-electric-blue transition-colors">Contact</a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X color="white" /> : <Menu color="white" />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-deep-black/95 backdrop-blur-xl border-b border-white/10 p-4 flex flex-col items-center gap-4 md:hidden"
        >
          <a href="#about" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">About</a>
          <a href="#skills" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">Skills</a>
          <a href="#projects" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">Projects</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">Contact</a>
        </motion.div>
      )}
    </nav>
  );
}

const Hero = () => (
  <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-20">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 max-w-5xl"
    >
      {/* Abstract 3D-ish decoration behind text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-electric-blue/20 rounded-full blur-[120px] -z-10 animate-pulse-slow" />

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-8xl font-extrabold mb-8 tracking-tight leading-tight"
      >
        Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue via-tech-purple to-neon-mint">Intelligent</span> <br />
        Web & Blockchain Experiences.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-lg md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
      >
        Hello! I'm <span className="text-electric-blue font-semibold">Shreya Majik</span> — a Full-Stack Developer and Blockchain Enthusiast who loves creating fast, modern, and intuitive digital experiences.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex flex-col md:flex-row gap-6 justify-center items-center"
      >
        <a href="#projects" className="px-8 py-4 bg-electric-blue text-deep-black font-bold rounded-full hover:bg-soft-cyan hover:scale-105 transition-all shadow-neon-blue w-full md:w-auto">
          Explore Projects
        </a>
        <a href="https://drive.google.com/file/d/1RZIplrXDcRcGD-lIcuorj5dzKLytSibr/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="px-8 py-4 border border-neon-mint text-neon-mint font-bold rounded-full hover:bg-neon-mint/10 hover:scale-105 transition-all w-full md:w-auto text-center flex items-center justify-center">
          Download Resume
        </a>
      </motion.div>
    </motion.div>
  </section>
);

function App() {
  return (
    <main className="relative w-full text-white min-h-screen">
      <Scene />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Leadership />
      <Projects />
      <Achievements />
      <Contact />
    </main>
  );
}

export default App;
