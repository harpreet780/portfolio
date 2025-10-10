import { useState, useEffect } from "react";
import { FiSend, FiUser, FiDownload } from "react-icons/fi";

export default function Banner() {
   const text = "Senior Frontend Developer";
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [speed, setSpeed] = useState(100); // typing speed

  useEffect(() => {
    const handleTyping = () => {
      let fullText = text;
      let updatedText = isDeleting
        ? fullText.substring(0, displayText.length - 1)
        : fullText.substring(0, displayText.length + 1);

      setDisplayText(updatedText);

      // Adjust speed for typing vs deleting
      if (!isDeleting && updatedText === fullText) {
        setTimeout(() => setIsDeleting(true), 1000); // wait before deleting
      } else if (isDeleting && updatedText === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }

      setSpeed(isDeleting ? 50 : 100); // faster delete
    };

    const timer = setTimeout(handleTyping, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, loopNum, speed]);


  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-10 sm:pb-20"
    >
        <div class="particle"></div>
                <div class="particle"></div>
                <div class="particle"></div>
                <div class="particle"></div>
                <div class="particle"></div>
                <div class="particle"></div>
                <div class="particle"></div>
                <div class="particle"></div>
                <div class="particle"></div>
      {/* Background Effects */}
      {/* <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-[180px] -top-40 -left-40"></div>
        <div className="absolute w-[500px] h-[500px] bg-cyan-400/20 rounded-full blur-[150px] top-40 right-0"></div>     
      </div> */}

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl px-4">
        <h1 className="text-6xl md:text-7xl font-extrabold mb-4 bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent animate-pulse">
          HARPREET
        </h1>
        <h2 className="min-h-[36px] text-2xl md:text-3xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
          {displayText}
        </h2>

        {/* Info Badge */}
        <div className="block sm:inline-flex items-center gap-4 px-6 py-3 mb-10 rounded-full border border-gray-700 bg-black/40 backdrop-blur-lg">
          <span className="absolute left-[50px] top-[25px] sm:static w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
          <span className="text-lg font-semibold text-cyan-400">
            React.js Specialist
          </span>
          <div className=" w-full h-[1px] my-3 sm:my-0 sm:w-px sm:h-6 bg-gray-700"></div>
          <span className="text-gray-400 font-medium">4.5+ Years Experience</span>
        </div>

        {/* Description */}
        <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
        I’m specialized in React.js and modern JavaScript frameworks. Over the years, I’ve built scalable, high-performance web applications with a focus on clean code, responsive design, and smooth user experiences.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <a
            href="#projects"
            target="_blank"
            className="w-full sm:w-auto justify-center flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 text-white font-medium shadow-lg transition-transform "
          >
            <FiSend className="text-lg" /> Explore My Work
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto justify-center flex items-center gap-2 px-6 py-3 rounded-full border border-cyan-400 text-cyan-400 font-medium hover:bg-cyan-400/10 transition"
          >
            <FiUser className="text-lg" /> Let&apos;s Connect
          </a>
          <a
            href="https://drive.google.com/file/d/1TukeI29dH-CDep1LlSys9bVxWmNUSMkz/view"
            target="_blank"
            className="w-full sm:w-auto justify-center flex items-center gap-2 px-6 py-3 rounded-full bg-gray-800 text-gray-200 font-medium hover:bg-gray-700 transition"
          >
            <FiDownload className="text-lg" /> Download CV
          </a>
        </div>

        {/* Tech Tags */}
        <div className="w-full sm:w-auto justify-center flex flex-wrap justify-center gap-4">
          {["React.js", "TypeScript", "Tailwind CSS", "Next.js", "Git"].map(
            (tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full border border-gray-700 bg-black/40 backdrop-blur-lg text-sm text-gray-300 hover:border-purple-400 hover:text-purple-400 transition"
              >
                {tag}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
