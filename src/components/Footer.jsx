import { FiMail, FiPhone, FiMapPin, FiSend, FiHeart, FiCoffee } from "react-icons/fi";
const Footer=()=> {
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
                <a key={i} href={link} className="hover:text-white transition">{link.replace("#","").charAt(0).toUpperCase()+link.replace("#","").slice(1)}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <p>harpreet.kaur@email.com</p>
            <p>7973959228</p>
            <p>Punjab, India</p>
          </div>
        </div>
        <div className="mt-8 text-center space-y-2 border-t border-white/10 pt-6">
         <p>&copy; 2024 Harpreet Kaur. All rights reserved.</p>
        </div>
      </footer>
    )
}
export default Footer;