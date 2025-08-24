import { FiLink } from "react-icons/fi";

const projects = [
  {
    title: "E-Commerce Dashboard",
    description: "Modern admin dashboard for e-commerce management with real-time analytics",
    tech: ["React", "TypeScript", "Tailwind CSS", "Chart.js"],
    features: ["Real-time data", "Responsive design", "Performance optimized"],
    liveDemo: "#",
  },
 {
  title: "Mission Efficiency",
  description: "Global initiative to accelerate energy efficiency adoption through advocacy, investment platforms, and stakeholder support.",
  tech: ["React", "Next.js", "Tailwind CSS", "Drupal"],
  features: [
    "Elevate energy efficiency on global agendas",
    "Support tools, resources, and training programs for stakeholders",
    "Investment marketplaces connecting projects with funders",
    "Real-time updates on pledges and progress",
    "Responsive and mobile-first design"
  ],
  liveDemo: "https://missionefficiency.org/"
},
  {
    title: "PennyProfit",
    description: "A platform that helps users save spare change through digital savings jars.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Stripe API", "Plaid API", "Wordpress"],
    features: [
      "Automatic round-ups from purchases",
      "Multiple savings jars for different goals",
      "Secure bank account integration",
      "Real-time transaction notifications"
    ],
    liveDemo: "https://www.mypennyprofit.com/"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="relative py-16">
      {/* Floating Background Shapes */}
      <div className="absolute top-1/5 left-1/5 w-[500px] h-[500px] bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/5 right-1/5 w-[400px] h-[400px] bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse delay-700" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-emerald-500/10 to-teal-600/10 rounded-full blur-3xl animate-pulse" />

      {/* Code Symbols */}
      <div className="absolute inset-0 text-6xl font-mono text-white/5 pointer-events-none">
        <span className="absolute top-[20%] left-[10%] animate-bounce delay-1200">&&</span>
        <span className="absolute top-[40%] left-[90%] animate-bounce delay-1500">++</span>
        <span className="absolute top-[90%] left-[60%] animate-bounce delay-2000">/&gt;</span>
      </div>

      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-2">
            My <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-gray-400">
            Some of the projects I have worked on using modern technologies
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition">
              
              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-3">{project.title}</h3>
              
              {/* Description */}
              <p className="text-gray-400 mb-4">{project.description}</p>

              {/* Features */}
              <ul className="mb-4 space-y-1">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                    <span className="text-cyan-400 text-[30px]">•</span> {feature}
                  </li>
                ))}
              </ul>

              {/* Tech badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-cyan-400/20 border border-purple-400/40 text-purple-400 rounded-full text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Live Demo Button */}
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-medium shadow-lg transition-transform duration-300"
              >
                <FiLink /> Live Demo
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
