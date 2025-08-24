import React from "react";

export default function Header() {
  return (
    <nav className="fixed top-0 left-0 w-full backdrop-blur-lg bg-black/60 border-b border-gray-800 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <div className="text-xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          Harpreet Kaur
        </div>
        <div className="hidden md:flex gap-8">
          {["Home", "About", "Experience", "Skills", "Projects", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-200 hover:text-teal-400 transition transition-duration-300"
              >
                {item}
              </a>
            )
          )}
        </div>
      </div>
    </nav>
  );
}
