import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Projects from './components/Projects';
import Team from './components/Team';
import UpworkAgency from './components/UpworkAgency';

import Testimonials from './components/Testimonials';

import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import Marquee from './components/Marquee';
import Preloader from './components/Preloader';

function App() {
  return (
    <div className="min-h-screen bg-dark-950 text-white overflow-x-hidden md:cursor-none">
      <Preloader />
      <ParticleBackground />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Services />
        <WhyChooseUs />
        <Projects />
        <Team />
        <UpworkAgency />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
