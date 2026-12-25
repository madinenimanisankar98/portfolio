import { Suspense, lazy } from 'react';
import Navbar from './components/Navbar.jsx';
import { BackgroundScene } from './components/Scene.jsx';
import { Home, About, Education, Skills, Projects, Achievements, Certifications, Experience, Goals, Contact, Footer } from './sections/Sections.jsx';

export default function App() {
  return (
    <>
      <Suspense fallback={null}><BackgroundScene /></Suspense>
      <Navbar />
      <main>
        <Home />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <Experience />
        <Goals />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
