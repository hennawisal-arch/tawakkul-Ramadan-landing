import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FormsOfTawakkul from './components/FormsOfTawakkul';
import FruitsSection from './components/FruitsSection';
import RewardSection from './components/RewardSection';
import ReflectionSection from './components/ReflectionSection';
import CommentSection from './components/CommentSection';
import Footer from './components/Footer';
import FloatingParticles from './components/ui/FloatingParticles';
import FallingJasmine from './components/ui/FallingJasmine';

function App() {
  useEffect(() => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      });
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <FloatingParticles />
      <FallingJasmine />
      <Navbar />
      <main className="relative z-20">
        <Hero />
        <FormsOfTawakkul />
        <FruitsSection />
        <RewardSection />
        <ReflectionSection />
        <CommentSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;