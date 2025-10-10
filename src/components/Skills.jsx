import React from "react";
import { FaCode, FaComments, FaEnvelope, FaHtml5, FaInbox, FaPaperPlane, FaPhone, FaReact } from "react-icons/fa";
import { PiChatFill } from "react-icons/pi";
import { SiMui, SiTailwindcss  } from "react-icons/si";
const Skills = () => {
  const skills = [
    "React.js",
    "JavaScript",
    "TypeScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Shadcn UI",
    "Material UI",
    "Bootstrap",
    "SASS/SCSS",
    "Redux",
    "Context API",
    "React Router",
    "Git/GitHub",
    "REST APIs",
    "Responsive Design",
    "Wordpress",
    "Figma",
    "ES6+",
    "Webpack",
    "Styled Components"
  ];
  
  return (
    <section id="skills" className="py-10 sm:py-16 relative overflow-hidden">
       <div className="message-icons">
        <FaReact />
        <FaHtml5 />
        <SiTailwindcss />
        <SiTailwindcss />
        <SiTailwindcss />
        <FaHtml5 />
        <SiTailwindcss />
        <SiMui />
      </div>
          {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[300px] h-[300px] bg-purple-500/20 rounded-full blur-[180px] top-40 -left-40"></div>
        <div className="absolute w-[300px] h-[300px] bg-cyan-400/20 rounded-full blur-[150px] top-40 right-0"></div>     
      </div>
      <div className="max-w-4xl mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-2">
            Technical{" "}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <p className="text-gray-400">
            Technologies and tools I work with to create amazing web experiences
          </p>
        </div>

        {/* Skills Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-3 sm:p-8 hover:bg-white/10 hover:border-white/20 transition">
            <div className="flex items-center mb-8">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-md flex items-center justify-center mr-4 shadow-lg">
                <FaCode className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-white">
                Frontend & Tools
              </h3>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
              {skills.map((skill, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-tr from-purple-500/10 to-cyan-400/10 backdrop-blur-lg border border-white/10 rounded-xl p-3 text-center text-gray-200 font-medium text-sm transition-transform duration-300 hover:border-purple-400 hover:text-purple-400 sm:hover:-translate-y-1 hover:shadow-lg hover:bg-gradient-to-r hover:from-purple-400/20 hover:to-cyan-400/20 hover:text-white cursor-pointer"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
