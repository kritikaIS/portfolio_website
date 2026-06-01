import "./App.css";
import "animate.css/animate.min.css";
import About from "./components/About";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Highlights from "./components/Highlights";
import Contact from "./components/Contact";
import Particles from "./components/Particles";
import AuroraBackground from "./components/AuroraBackground";
import AnimatedCursor from "./components/AnimatedCursor";

function App() {
  return (
    <>
      <AnimatedCursor />
      <AuroraBackground />

      {/* Particles layer on top of aurora */}
      <div style={{ width: "100%", height: "100%", position: "fixed", zIndex: -1 }}>
        <Particles
          particleColors={["#a78bfa", "#60a5fa", "#f472b6", "#ffffff", "#818cf8"]}
          particleCount={180}
          particleSpread={10}
          speed={0.4}
          particleBaseSize={80}
          moveParticlesOnHover={true}
          alphaParticles={true}
          disableRotation={false}
          sizeRandomness={1.2}
        />
      </div>

      <Navbar />
      <Hero />
      <About />
      <Journey />
      <Skills />
      <Projects />
      <Highlights />
      <Contact />

      <a
        href="#top"
        className="btn btn-ghost btn-circle bg-zinc-300 fixed bottom-10 right-18 z-50 text-2xl text-black floating-icon"
      >
        {" "}
        ↑{" "}
      </a>
    </>
  );
}

export default App;
