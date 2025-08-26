import React, { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Header() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ["Home", "About", "Experience", "Skills", "Projects", "Contact"];

  // Active section tracking
  useEffect(() => {
    const sections = navItems.map((item) =>
      document.getElementById(item.toLowerCase())
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  // Disable body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <nav className="w-full fixed top-0 left-0 backdrop-blur-lg bg-black/60 border-b border-gray-800 z-50">
      <div className="w-full sm:max-w-6xl mx-auto flex justify-between items-center px-4 py-4">
        {/* Logo */}
        <div className="text-xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          Harpreet Kaur
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => {
            const id = item.toLowerCase();
            return (
              <a
                key={item}
                href={`#${id}`}
                className={`transition duration-300 ${
                  activeSection === id
                    ? "text-purple-400 border-b-2 border-purple-400 pb-1"
                    : "text-gray-200 hover:text-purple-400"
                }`}
              >
                {item}
              </a>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/60 h-screen w-full z-[-1]"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Dropdown Mobile Menu */}
      <div
        className={`absolute top-[60px] left-0 w-full bg-[#0f172a] bg-gradient-to-br from-purple-500/20 
        md:hidden flex px-4 flex-col items-start gap-6 py-6 transform transition-all duration-500 ease-in-out z-50
        ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5 pointer-events-none"}`}
      >
        {navItems.map((item) => {
          const id = item.toLowerCase();
          return (
            <a
              key={item}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
              className={`text-left text-lg transition duration-300 ${
                activeSection === id
                  ? "text-purple-400 border-b border-purple-400 pb-1"
                  : "text-white hover:text-purple-400"
              }`}
            >
              {item}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
