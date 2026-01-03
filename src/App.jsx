import gsap from "gsap";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Toaster } from "react-hot-toast";
import Lenis from "lenis";


// Initialize Lenis
const lenis = new Lenis({
  autoRaf: true,
});

// Listen for the scroll event and log the event data
lenis.on('scroll', (e) => {
  // console.log(e);
});



gsap.registerPlugin(ScrollTrigger);

const App = () => {
  return (
    <div className="max-w-7xl mx-auto">
      {/* toast message */}
      <Toaster position="top-center" reverseOrder={false} />

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
