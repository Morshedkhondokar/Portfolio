import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useState, useEffect } from "react";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoMdClose } from "react-icons/io";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const navlinks = ["Home", "About", "Skills", "Projects", "Contact"];
  const [active, setActive] = useState("Home");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effects
  useEffect(() => {
    const onScroll = () => {
      // Update navbar background on scroll
      setScrolled(window.scrollY > 50);

      // Update active link based on section
      navlinks.forEach((nav) => {
        const section = document.getElementById(nav.toLowerCase());
        if (section && window.scrollY >= section.offsetTop - 100) {
          setActive(nav);
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll to section
  const handleClick = (id) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActive(id);
      setIsOpen(false);
    }
  };

  // GSAP animations
  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.from(".logo", {
      opacity: 0,
      x: -50,
      duration: 0.8,
      ease: "power3.out",
    })
    .from(".link-item", {
      opacity: 0,
      y: -30,
      stagger: 0.1,
      duration: 0.6,
      ease: "back.out(1.7)",
    }, "-=0.4")
    .from(".menu-btn", {
      opacity: 0,
      scale: 0,
      duration: 0.5,
      ease: "back.out(1.7)",
    }, "-=0.3");
  }, []);

  return (
    <>
      {/* Navbar - Reduced Height */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-slate-950/35 backdrop-blur-xl shadow-lg shadow-cyan-500/10 py-2"
            : "bg-transparent backdrop-blur-sm py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
          {/* Logo with glow effect */}
          <div
            className="logo group cursor-pointer"
            onClick={() => handleClick("Home")}
          >
            <h1 className="relative text-2xl sm:text-3xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:via-blue-500 group-hover:to-cyan-400 transition-all duration-500">
                Rashed
              </span>
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-1">
            {navlinks.map((navlink, index) => (
              <li
                key={index}
                className="link-item relative group "
                onClick={() => handleClick(navlink)}
              >
                <button
                  className={`relative cursor-pointer px-4 py-2 font-semibold text-base transition-all duration-300 rounded-lg overflow-hidden ${
                    active === navlink
                      ? "text-white"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {/* Active background */}
                  <span
                    className={`absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-300 ${
                      active === navlink
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-10"
                    }`}
                  ></span>
                  
                  {/* Hover effect */}
                  <span className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-400/30 rounded-lg transition-all duration-300"></span>
                  
                  {/* Text */}
                  <span className="relative z-10 flex items-center gap-2">
                    {navlink}
                    {active === navlink && (
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden menu-btn relative group p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-20 group-hover:opacity-40 rounded-lg transition-opacity duration-300"></div>
            <div className="relative z-10 text-2xl text-cyan-400 group-hover:text-white transition-colors duration-300">
              {!isOpen && <HiMenuAlt3 />}
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-slate-950/98 backdrop-blur-xl z-50 transition-transform duration-500 ease-out border-l border-cyan-500/20 shadow-2xl shadow-cyan-500/20 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <MobileMenu
          links={navlinks}
          handleClick={handleClick}
          active={active}
          setIsOpen={setIsOpen}
        />
      </div>
    </>
  );
};

export default Navbar;