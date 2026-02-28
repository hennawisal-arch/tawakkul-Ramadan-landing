import { useEffect, useRef } from 'react';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
      <div
        ref={heroRef}
        className="max-w-4xl mx-auto text-center opacity-0 translate-y-8 transition-all duration-1000"
      >
        <h1 className="font-arabic text-8xl md:text-9xl text-gold-400 mb-6 animate-float">
          توكل
        </h1>
        
        <h2 className="text-2xl md:text-3xl text-beige-100 mb-4 font-light">
          Tawakkul – Trusting Allah beyond fear, beyond doubt, beyond logic.
        </h2>
        
        <p className="text-lg text-beige-100/80 mb-12 max-w-2xl mx-auto font-arabic rtl">
          والتوكل هو الثقة الكاملة بالله في كل أمر، صغيره وكبيره
        </p>
        
        <p className="text-base text-beige-100/60 mb-12 max-w-2xl mx-auto">
          Complete reliance on Allah in all matters, knowing that His plan is perfect 
          even when we cannot see the full picture.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-gold-500/20 border border-gold-500 text-gold-400 rounded-lg hover:bg-gold-500/30 transition-all duration-300 transform hover:scale-105">
            Begin the Journey
          </button>
          <button className="px-8 py-3 bg-transparent border border-beige-100/30 text-beige-100 rounded-lg hover:border-gold-500 hover:text-gold-400 transition-all duration-300 transform hover:scale-105">
            Reflect Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;