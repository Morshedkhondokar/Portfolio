import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJsSquare, 
  FaReact, 
  FaNodeJs, 
  FaBootstrap, 
  FaGitAlt,
  FaPython
} from "react-icons/fa";
import { 
  SiNextdotjs, 
  SiTailwindcss, 
  SiMongodb, 
  SiRedux, 
  SiGraphql, 
  SiFirebase,
  SiJsonwebtokens
} from "react-icons/si";


const Skills = () => {
  useGSAP(() => {
    // Section title animation
    gsap.from(".skills-title", {
      opacity: 0,
      y: 50,
      duration: 1,
      scrollTrigger: {
        trigger: ".skills-title",
        start: "top 80%",
      },
    });

    // Skill items animation
    gsap.utils.toArray(".skill-item").forEach((item) => {
      gsap.from(item, {
        opacity: 0,
        scale: 0.5,
        duration: 0.5,
        scrollTrigger: {
          trigger: item,
          start: "top 90%",
          toggleActions: "play reverse play reverse",
        },
      });
    });
  }, []);

  const skills = [
    { name: "HTML", icon: <FaHtml5 />, color: "text-orange-500" },
    { name: "CSS", icon: <FaCss3Alt />, color: "text-blue-500" },
    { name: "JavaScript", icon: <FaJsSquare />, color: "text-yellow-400" },
    { name: "React", icon: <FaReact />, color: "text-cyan-400" },
    { name: "Next.js", icon: <SiNextdotjs />, color: "text-white" },
    { name: "TailwindCSS", icon: <SiTailwindcss />, color: "text-cyan-400" },
    { name: "Bootstrap", icon: <FaBootstrap />, color: "text-purple-500" },
    { name: "Node.js", icon: <FaNodeJs />, color: "text-green-500" },
    { name: "Python", icon: <FaPython />, color: "text-blue-600"},
    { name: "JWT", icon: <SiJsonwebtokens />, color: "text-pink-500" },
    { name: "MongoDB", icon: <SiMongodb />, color: "text-green-500" },
    { name: "Redux Toolkit", icon: <SiRedux />, color: "text-purple-500" },
    { name: "GraphQL", icon: <SiGraphql />, color: "text-pink-500" },
    { name: "Firebase", icon: <SiFirebase />, color: "text-yellow-500" },
    { name: "Git", icon: <FaGitAlt />, color: "text-orange-600" },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen py-20 px-4 relative overflow-hidden flex items-center"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>
      <div className="absolute top-20 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Section Title */}
        <div className="skills-title text-center mb-16">
          <p className="text-cyan-400 font-semibold text-sm uppercase tracking-widest mb-3">
            My Expertise
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4">
            Technical{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-16">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="skill-item group relative"
            >
              {/* Card */}
              <div className="relative bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-xl p-6
               hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-2  
               h-full flex flex-col items-center justify-center">
                {/* Icon */}
                <div className={`text-5xl ${skill.color} mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  {skill.icon}
                </div>
                
                {/* Skill Name */}
                <h4 className="text-white font-semibold text-sm text-center">
                  {skill.name}
                </h4>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;