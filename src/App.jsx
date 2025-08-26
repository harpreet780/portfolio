import Header from './components/Header';
import Banner from './components/Banner';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {

  return (
    <div className="bg-[#0f172a] relative w-full overflow-hidden">
      {/* Main Content */}
      <div className="bg-gradient-to-br from-[#0b0b16] via-[#0f1a2d] to-[#111827] relative z-10">
        <Header />
        <Banner />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
