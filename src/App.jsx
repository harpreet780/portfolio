import { useState } from 'react'
import Header from './components/Header';
import Banner from './components/Banner';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const particles = new Array(9).fill(null);

  return (
    <div className="bg-[#0f172a] relative">
      
      <div className="absolute inset-0 w-full  h-full pointer-events-none">
        {particles.map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full bg-white/10 animate-float`}
            style={{
              left: `${10 * (i + 1)}%`,
              width: `${3 + (i % 3) * 2}px`,
              height: `${3 + (i % 3) * 2}px`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>
    <div className="bg-gradient-to-br from-[#0b0b16] via-[#0f1a2d] to-[#111827]">
      <Header/>
      <Banner/>
      <About/>
      <Experience/>
      <Skills/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
    </div>
  )
}
