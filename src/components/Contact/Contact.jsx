import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaPaperPlane } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // GSAP animations
  useGSAP(() => {
    gsap.from(".contact-left", {
      opacity: 0,
      x: -80,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: { trigger: "#contact", start: "top 80%" },
    });

    gsap.from(".contact-right", {
      opacity: 0,
      x: 80,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: { trigger: "#contact", start: "top 80%" },
    });

    gsap.from(".contact-header", {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: ".contact-header", start: "top 85%" },
    });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData)
    setFormData({ name: "", email: "", message: "" });
    toast.success("Message Sent!");
  };

  return (
    <section
      id="contact"
      className="relative py-28 px-6 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/10 blur-3xl rounded-full" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 blur-3xl rounded-full" />

      {/* Contact Header */}
      <div className="contact-header text-center mb-20">
        <p className="text-cyan-400 font-semibold text-sm uppercase tracking-widest mb-3">
          Get in Touch
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-3">
          Let's Create{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Something Amazing
          </span>
        </h2>

        <div className="flex justify-center items-center gap-2">
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-pulse"></div>
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        {/* LEFT CONTENT */}
        <div className="contact-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4">
            Let’s Build{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Something Great
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-md mb-10">
            Building modern, scalable web applications with a strong focus on
            performance and clean architecture.
          </p>

          <div className="space-y-3 text-gray-300 text-sm">
            <p>• Full-stack web development</p>
            <p>• Scalable application architecture</p>
            <p>• Modern UI engineering</p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="contact-right">
          <form
            onSubmit={handleSubmit}
            className="relative bg-slate-900/50 backdrop-blur-xl border border-slate-700/40 rounded-2xl p-10 shadow-2xl"
          >
            <div className="space-y-6">
              <input
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full px-5 py-4 rounded-xl bg-black/15 backdrop-blur-md border border-white/20 text-white placeholder-gray-400 shadow-inner focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40 focus:shadow-lg focus:shadow-cyan-500/30 transition-all"
              />

              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your email"
                className="w-full px-5 py-4 rounded-xl bg-black/15  backdrop-blur-md border border-white/20 text-white placeholder-gray-400 shadow-inner focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40 focus:shadow-lg focus:shadow-cyan-500/30 transition-all"
              />

              <textarea
                required
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className="w-full px-5 py-4 rounded-xl bg-black/15  backdrop-blur-md border border-white/20 text-white placeholder-gray-400 shadow-inner resize-none focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40 focus:shadow-lg focus:shadow-cyan-500/30 transition-all"
              />
                {/* submit btn  */}
              <button
                type="submit"
                className="
                w-full flex items-center justify-center gap-3 py-5 rounded-2xl font-bold
                text-white text-lg  bg-gradient-to-r from-cyan-500 to-blue-500
                shadow-lg shadow-cyan-500/30 transform transition-all duration-300
                hover:scale-105 hover:shadow-xl hover:shadow-blue-500/40
                group relative overflow-hidden cursor-pointer
              "
              >
                <span className="relative z-10">Send Message</span>
                <FaPaperPlane className="relative z-10 transition-transform duration-300 group-hover:translate-x-2 group-hover:-rotate-12" />

                {/* Animated glow effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-30 blur-xl rounded-2xl animate-pulse"></span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
