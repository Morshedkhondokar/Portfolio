import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import img from "../../../public/image/rashed.jpg";

const About = () => {
  useGSAP(() => {
    // Section title animation
    gsap.from(".about-title", {
      opacity: 0,
      y: 50,
      duration: 1,
      scrollTrigger: {
        trigger: ".about-title",
        start: "top 80%",
      },
    });

    // Image animation
    gsap.from(".about-image", {
      opacity: 0,
      x: -100,
      duration: 1,
      scrollTrigger: {
        trigger: ".about-image",
        start: "top 80%",
        // markers: true,
      },
    });

    // Content animation
    gsap.from(".about-text", {
      opacity: 0,
      x: 100,
      duration: 1,
      scrollTrigger: {
        trigger: ".about-text",
        start: "top 80%",
      },
    });
  }, []);

  return (
    <section
      id="about"
      className="min-h-screen py-10 px-8 md:px-14 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Section Title */}
        <div className="about-title text-center mb-16">
          <p className="text-cyan-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Get To Know Me
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4">
            About{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
        </div>

        {/* Main Content with Image */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image Section */}
          <div className="about-image flex justify-center lg:justify-start">
            <div className="relative group">
              {/* Decorative background */}
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl opacity-20 group-hover:opacity-30 blur-xl transition-opacity duration-500"></div>

              {/* Main image container */}
              <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden border-2 border-slate-800/50 group-hover:border-cyan-500/50 transition-all duration-500 shadow-2xl shadow-cyan-500/10">
                <img
                  src={img}
                  alt="Rashed - MERN Stack Developer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Decorative corner elements */}
              <div className="absolute -top-6 -left-6 w-24 h-24 border-t-4 border-l-4 border-cyan-400/50 rounded-tl-3xl"></div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-4 border-r-4 border-blue-500/50 rounded-br-3xl"></div>
            </div>
          </div>

          {/* Text Content */}
          <div className="about-text space-y-6">
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                Hi! I'm{" "}
                <span className="text-cyan-400 font-semibold">Rashed</span>, a
                passionate MERN Stack Developer specializing in building
                exceptional digital experiences. With a strong foundation in
                MongoDB, Express.js, React, and Node.js, I create modern web
                applications that are both beautiful and functional.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                I love transforming complex problems into simple, elegant
                solutions. Whether it's crafting responsive user interfaces or
                architecting robust backend systems, I'm committed to writing
                clean, maintainable code that stands the test of time.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies,
                contributing to open-source projects, or sharing knowledge with
                the developer community. Let's build something amazing together!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
