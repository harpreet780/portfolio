import { FaBuilding, FaCalendarAlt, FaMapMarkerAlt, FaBolt } from "react-icons/fa";

const skills = [
    "React.js",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Git",
    "wordpress",
    "Figma",
    "Shadcn UI",
    "Next.js",
    "Redux",
    "TypeScript",
    "REST APIs",
    "Material UI",
    "Bootstrap",]



export default function Experience() {
    return (
        <section
            id="experience"
            className="relative sm:py-20 py-5 overflow-hidden"
        >
            {/* Floating Emojis */}
            <div className="absolute inset-0 text-4xl opacity-10 pointer-events-none">
                <span className="absolute top-[15%] left-[15%] animate-bounce">⚛️</span>

            </div>

            <div className="relative max-w-4xl mx-auto px-4">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-white">
                        Work{" "}
                        <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                            Experience
                        </span>
                    </h2>
                    <p className="text-gray-400 mt-2">
                        My professional journey in frontend development
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical Line */}
                    <div className="hidden sm:block absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-blue-500 to-cyan-400 rounded"></div>
                    <div className="relative sm:pl-16 p-0 mb-12">
                        {/* Dot */} 
                        <div className="hidden sm:block absolute left-3 top-2 w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 border-4 border-black shadow-lg">
                        </div>
                        <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition">
                            <div className="absolute -top-3 -right-3 bg-gradient-to-r from-purple-500 to-cyan-400 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 animate-bounce">
                                <FaBolt size={14} />
                                Current
                            </div>

                            <h3 className="text-xl font-bold text-white">Senior Frontend Developer</h3>
                            <div className="flex items-center gap-2 text-purple-400 font-semibold mb-3">
                                <FaBuilding size={16} /> Keymouse IT Pvt Limited
                            </div>

                            {/* Meta */}
                            <div className="flex flex-wrap gap-4 text-gray-400 text-sm mb-4">
                                <div className="flex items-center gap-1">
                                    <FaCalendarAlt size={14} className="text-purple-400" />
                                    2021 - Present
                                </div>
                                <div className="flex items-center gap-1">
                                    <FaMapMarkerAlt size={14} className="text-cyan-400" />
                                    Punjab, India
                                </div>
                                <span className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-cyan-400/20 border border-purple-400/40 text-purple-400 rounded-full text-xs">
                                    Full-time
                                </span>
                            </div>

                            {/* Description */}
                            <ul className="space-y-2 text-gray-300 text-md mb-2 ml-5">
                                <li className="list-disc">Developed and maintained responsive web apps using React.js</li>
                                <li className="list-disc">Collaborated with teams to implement user-friendly UIs</li>
                                <li className="list-disc">Optimized performance improving load time by 40%</li>
                                <li className="list-disc">Ensured cross-device responsive designs</li>
                                <li className="list-disc">Mentored junior developers and reviewed code</li>
                            </ul>

                            {/* Tech Tags */}
                            <div className="flex flex-wrap gap-2 mt-4">
                                {skills.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-cyan-400/20 border border-purple-400/40 text-purple-400 rounded-full text-xs transition"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
