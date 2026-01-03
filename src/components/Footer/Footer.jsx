import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 py-6 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Logo/Signature */}
        <div className="text-lg font-bold text-white flex items-center gap-1">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Rashed
          </span>
          <span className="text-gray-400 text-sm">DEV</span>
        </div>

        {/* Social Links */}
        <div className="flex space-x-5">
          {[FaGithub, FaLinkedin, FaTwitter, FaEnvelope].map((Icon, idx) => (
            <a
              key={idx}
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-transform duration-300 transform hover:-translate-y-1 hover:scale-110"
            >
              <Icon className="text-xl" />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm md:text-right">
          &copy; {currentYear} Rashed. All rights reserved.
        </p>
      </div>

      {/* Optional subtle separator */}
      <div className="mt-4 h-px w-full bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"></div>
    </footer>
  );
};

export default Footer;
