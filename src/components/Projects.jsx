import { FiLink } from "react-icons/fi";

const projects = [
  {
    title: "Pipeline",
    description: "It is a platform designed to manage sales pipelines, automate workflow, & help teams track deals and customer interactions efficiently. It focuses on CRM-like functionality with dashboards, reporting, and workflow automation.",
    tech: ["React", "Node.js", "Tailwind CSS"],
    features: [
      "Automate workflow tasks and notifications",
      "Collaborate with team members in real-time",
      "Track deal progress and generate reports",
    ],
    liveDemo: "https://app.withpipeline.com/"
  }
  ,
  {
    title: "Mission Efficiency",
    description: "Global initiative to accelerate energy efficiency adoption through advocacy, investment platforms, and stakeholder support.",
    tech: ["React", "Next.js", "Tailwind CSS", "Drupal"],
    features: [
      "Elevate energy efficiency on global agendas",
      "Support tools, resources, and training programs for stakeholders",
      "Investment marketplaces connecting projects with funders",
      "Real-time updates on pledges and progress",
    ],
    liveDemo: "https://missionefficiency.org/"
  },
  {
    title: "PennyProfit",
    description: "A platform that helps users save spare change through digital savings jars.",
    tech: ["React", "Python", "Stripe API", "Plaid API", "Wordpress", "Elementor"],
    features: [
      "Automatic round-ups from purchases",
      "Multiple savings jars for different goals",
      "Secure bank account integration",
      "Real-time transaction notifications",
      "Responsive and mobile-first design"
    ],
    liveDemo: "https://www.mypennyprofit.com/"
  },
  {
    title: "Nigeria Energy Transition Plan",
    description: "Nigeria's initiative to achieve carbon neutrality by 2060 through renewable energy adoption, energy efficiency, and clean technology across key sectors.",
    tech: ["Wordpress", "Elementor", "Performance Optimization"],
    features: [
      "Increase renewable energy capacity including solar, wind, and hydropower",
      "Promote electric vehicles and clean cooking solutions",
      "Adopt energy-efficient industrial practices",
      "Provide online planning tools and public helpdesk for stakeholders"
    ],
    liveDemo: "https://www.energytransition.gov.ng/"
  },
  {
    title: "Sustainable Energy Policy Hub (SEforALL)",
    description: "An interactive platform providing policymakers with guidelines, tools, and templates to develop effective energy policies and regulatory frameworks.",
    tech: ["React", "Tailwind CSS", "Strapi"],
    features: [
      "Access to a comprehensive resource library on energy policy",
      "Structured decision-making framework for policy development",
      "Collaboration with international organizations and thought leaders"
    ],
    liveDemo: "https://policyhub.seforall.org/"
  },
  {
    title: "Nooora Beauty Concierge",
    description: "Nooora is an on-demand beauty service operating in Dubai, offering over 200 premium salon treatments delivered directly to your doorstep.",
    tech: ["React", "Typescript", "Tailwind CSS", "Strapi", "Wordpress", "Elementor"],
    features: [
      "Over 200 premium beauty services",
      "Qualified professionals",
      "Convenient at-home appointments",
      "Flexible booking via WhatsApp",
      "Exclusive discounts and offers"
    ],
    liveDemo: "https://nooora.ae/"
  }

];

const Projects = () => {
  return (
    <section id="projects" className="relative py-10 sm:py-16">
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
        <div className="text-center mb-5 sm:mb-16">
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
