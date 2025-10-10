import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";
const Footer = () => {
  return (

    <footer className="relative bg-gradient-to-br from-black via-gray-900 to-black text-gray-400 pt-12 pb-6 border-t border-white/10">
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <h3 className="text-white font-bold text-2xl bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Harpreet Kaur</h3>
          <p>Frontend Developer specializing in React.js with 4.5+ years of experience creating beautiful, responsive web applications with modern technologies.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <div className="grid grid-cols-1 gap-2">
            {["#about", "#skills", "#experience", "#projects", "#contact"].map((link, i) => (
              <a key={i} href={link} className="hover:text-white transition">{link.replace("#", "").charAt(0).toUpperCase() + link.replace("#", "").slice(1)}</a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Contact Info</h4>
          <p>harpreetsaini7973@gmail.com</p>
          <p>7973959228</p>
          <p>Punjab, India</p>
          <div className="flex justify-start space-x-4 mt-4">
            {/* Github */}
            <a
              href="https://github.com/harpreet780"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-2 bg-black/40 backdrop-blur rounded-full border border-gray-600 hover:border-teal-400 transition-all duration-300 hover:scale-110"
            >
              <FaGithub className="h-4 w-4 text-gray-300 group-hover:text-teal-400 transition-colors" />
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-pink-500/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
            </a>

            {/* Linkedin */}
            <a
              href="https://www.linkedin.com/in/er-harpreet-saini-72812419b"
              target="_blank"
              className="group relative p-2 bg-black/40 backdrop-blur rounded-full border border-gray-600 hover:border-blue-400 transition-all duration-300 hover:scale-110"
            >
              <FaLinkedin className="h-4 w-4 text-gray-300 group-hover:text-blue-400 transition-colors" />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
            </a>

            {/* Mail */}
            <a
              href="mailto:harpreetsaini7973@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-2 bg-black/40 backdrop-blur rounded-full border border-gray-600 hover:border-blue-400 transition-all duration-300 hover:scale-110"
            >
              <FaEnvelope className="h-4 w-4 text-gray-300 group-hover:text-blue-400 transition-colors" />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
            </a>
          </div>
        </div>
      </div>
      <div className="mt-8 text-center space-y-2 border-t border-white/10 pt-6">
        <p>&copy; 2025 Harpreet Kaur. All rights reserved.</p>
      </div>
    </footer>
  )
}
export default Footer;