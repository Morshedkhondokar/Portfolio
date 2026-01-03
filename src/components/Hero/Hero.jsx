import { useGSAP } from "@gsap/react";
import img from "../../../public/image/rashed.jpg";
import gsap from "gsap";

const Hero = () => {
  useGSAP(() => {
    // Staggered entrance animations
    gsap.from(".hero-badge", {
      opacity: 0,
      y: -20,
      duration: 0.6,
      ease: "back.out(1.7)",
    });
    
    gsap.from(".hero-title", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      delay: 0.2,
      ease: "power3.out",
    });
    
    gsap.from(".hero-subtitle", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      delay: 0.4,
      ease: "power3.out",
    });
    
    gsap.from(".hero-description", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      delay: 0.6,
      ease: "power3.out",
    });
    
    gsap.from(".hero-buttons", {
      opacity: 0,
      y: 20,
      duration: 0.8,
      delay: 0.8,
      ease: "power3.out",
    });
    
    gsap.from(".circle-img", {
      opacity: 0,
      scale: 0.5,
      duration: 2,
      delay: 0.3,
      ease: "elastic.out(1, 0.6)",
    });
    
    // Floating animation for the image
    gsap.to(".circle-img", {
      y: -20,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    
    // Subtle rotation animation for decorative elements
    gsap.to(".orbital-dot", {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: "none",
      transformOrigin: "center center",
    });
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen pt-10 flex items-center relative overflow-hidden"
    >
      {/* Animated background gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 opacity-90"></div>
      <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="px-4 w-full h-full relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-16 py-10">
          
          {/* TEXT CONTENT */}
          <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6">
            {/* Badge with glow effect */}
            <div className="hero-badge inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest 
            border-2 border-cyan-400/50 bg-cyan-400/10 text-cyan-400 px-5 py-2 rounded-full backdrop-blur-sm hover:border-cyan-400
             hover:bg-cyan-400/20 transition-all duration-300">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
              Hello
            </div>

            {/* Name with gradient */}
            <h1 className="hero-title text-5xl sm:text-6xl lg:text-7xl font-black ">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Rashed
              </span>
            </h1>

            {/* Title with animated underline */}
            <div className="hero-subtitle space-y-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight">
                <span className="text-white">MERN Stack</span>{" "}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Developer
                </span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto lg:mx-0 rounded-full"></div>
            </div>

            {/* Description with better typography */}
            <p className="hero-description text-lg text-gray-300 max-w-xl mx-auto lg:mx-0 ">
              Crafting exceptional digital experiences with modern web technologies. 
              Specialized in building scalable, performant applications that users love.
            </p>

            {/* Enhanced Buttons */}
            <div className="hero-buttons flex flex-wrap justify-center lg:justify-start gap-4 ">
              <a
                href="#contact"
                className="group relative bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-4 px-8 rounded-xl overflow-hidden shadow-2xl shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Let's Connect
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>

              <a
                href="#projects"
                className="group relative border-2 border-cyan-400 text-cyan-400 font-bold py-4 px-8 rounded-xl overflow-hidden hover:text-white transition-colors duration-300"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View Projects
                  <svg className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </a>
            </div>
          </div>

          {/* IMAGE CONTENT */}
          <div className="flex justify-center lg:w-1/2 relative">
            {/* Orbital decorative elements */}
            <div className="orbital-dot absolute inset-0 md:inset-10 flex  items-center justify-center pointer-events-none ">
              <div className="absolute top-0 w-full h-full ">
                <div className="absolute top-1/4 left-0 w-3 h-3 bg-cyan-400 rounded-full blur-sm"></div>
                <div className="absolute bottom-1/4 right-0 w-3 h-3 bg-purple-500 rounded-full blur-sm"></div>
                <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-blue-500 rounded-full blur-sm"></div>
              </div>
            </div>

            {/* Main Image with enhanced styling */}
            <div className="circle-img relative mt-6 w-72 h-80 sm:w-80 sm:h-96 lg:w-86 lg:h-[420px] ">
              {/* Glowing ring effect */}
              <div className="absolute inset-0 rounded-[60px] bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 p-1 shadow-2xl shadow-cyan-500/50">
                <div className="absolute inset-0 m-1 rounded-[55px] bg-slate-900"></div>
              </div>

              {/* Image container */}
              <div className="relative w-full h-full p-2">
                <div className="w-full h-full rounded-[50px] overflow-hidden border-2 border-slate-700/50">
                  <img
                    src={img}
                    alt="Rashed - MERN Stack Developer"
                    className="w-full h-full object-cover object-center hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>

              {/* Decorative corner accents */}
              <div className="absolute -top-4 -left-4 w-8 h-8 border-t-4 border-l-4 border-cyan-400 rounded-tl-3xl"></div>
              <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-4 border-r-4 border-blue-500 rounded-br-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;