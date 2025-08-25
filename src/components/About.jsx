import React from "react";
import { FaUser, FaCode, FaHeart, FaCoffee, FaAward, FaLightbulb } from "react-icons/fa";
import { GiTargetDummy } from "react-icons/gi";
import { PiGraduationCapFill } from "react-icons/pi";


const keyIcons = [
    {
        icon: <PiGraduationCapFill size={30} />,
        title: "BTech Graduate",
        desc: "Strong technical foundation",
    },
    {
        icon: <FaAward size={30} />,
        title: "5+ Years Experience",
        desc: "Frontend development expertise",
    },
    {
        icon: <GiTargetDummy size={30} />,
        title: "Project Success",
        desc: "10+ successful deliveries",
    },
    {
        icon: <FaLightbulb size={30} />,
        title: "Innovation",
        desc: "Creative problem solving",
    },
]
const keypoints = [
    "React.js Expertise",
    "Modern JavaScript (ES6+)",
    "Responsive Design",
    "Performance Optimization",
    "UI/UX Implementation",
    "Team Collaboration",
    "Problem Solving",
    "Continuous Learning",
]
const About = () => {
    return (
        <section
            id="about"
            className="relative overflow-hidden py-8 sm:py-20"
        >
            {/* Floating Background Shapes */}
            <div className="absolute top-1/5 left-1/5 w-[500px] h-[500px] bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/5 right-1/5 w-[400px] h-[400px] bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse delay-700" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-emerald-500/10 to-teal-600/10 rounded-full blur-3xl animate-pulse" />

            {/* Code Symbols */}
            <div className="absolute inset-0 text-6xl font-mono text-white/5 pointer-events-none">
                <span className="absolute top-[10%] left-[10%] animate-bounce">&lt;/&gt;</span>
                <span className="absolute top-[70%] sm:top-[60%] left-[30%] animate-bounce delay-1200">||</span>
                <span className="absolute top-[40%] left-[90%] animate-bounce delay-1500">++</span>
                <span className="absolute top-[90%] left-[60%] animate-bounce delay-2000">/&gt;</span>
            </div>

            <div className="container mx-auto relative z-10 px-4 lg:px-12">
                {/* Section Header */}
                <div className="text-center mb-5 sm:mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white">
                        About{" "}
                        <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                            Me
                        </span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
                        Passionate frontend developer with a love for creating beautiful,
                        functional web experiences
                    </p>
                </div>

                {/* About Content */}
                <div className="flex flex-col md:flex-row gap-5 sm:gap-12 mb-16">
                    {/* Journey */}
                    <div className="flex-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition flex flex-col">
                        <h3 className="text-2xl font-bold text-white mb-4">My Journey</h3>
                        <p className="text-gray-300 leading-relaxed mb-4">
                            Started my career as a Frontend Developer at{" "}
                            <span className="text-purple-400 font-semibold">KeyMouseIT Pvt Limited</span>,
                            where I've grown from handling basic UI components to architecting complex React applications.
                            My passion lies in creating intuitive user interfaces that provide excellent user experiences.
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            Throughout my career, I've worked on various projects ranging from{" "}
                            <span className="text-purple-400 font-semibold">e-commerce platforms</span> to{" "}
                            <span className="text-purple-400 font-semibold">enterprise dashboards</span>,
                            always focusing on performance, accessibility, and modern design principles.
                        </p>
                    </div>

                    {/* Skills */}
                    <div className="flex-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition flex flex-col">
                        <h4 className="text-2xl font-bold text-white mb-4">
                            What I Bring
                        </h4>
                        <div className="sm:grid grid-cols-2 gap-3 text-gray-300">
                            {keypoints.map((skill, i) => (
                                <div key={i} className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400" />
                                    {skill}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>


                {/* Achievements */}
                <div>
                    <h3 className="text-2xl font-bold text-white mb-8 text-center">
                        Key{" "}
                        <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                            Achievements
                        </span>
                    </h3>
                    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
                        {keyIcons.map((a, i) => (
                            <div
                                key={i}
                                className="group bg-white/5 backdrop-blur-xl border border-white/10 
                 rounded-2xl p-6 text-center cursor-pointer 
                 transition-all duration-500 ease-in-out 
                 hover:bg-white/10 hover:border-white/20 
                 hover:-translate-y-2 hover:scale-105 
                 hover:shadow-2xl"
                            >
                                {/* Icon */}
                                <div className="flex justify-center mb-3 text-purple-400 
                      transition-colors duration-300 group-hover:text-cyan-400 
                      group-hover:animate-bounce">
                                    {a.icon}
                                </div>

                                {/* Title */}
                                <h4 className="text-lg font-semibold text-white">
                                    {a.title}
                                </h4>

                                {/* Description */}
                                <p className="text-gray-400 text-sm">
                                    {a.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
