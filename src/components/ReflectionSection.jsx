import { useEffect, useRef } from 'react';

const ReflectionSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'scale-100');
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-20 px-6 min-h-screen flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-b from-gold-500/5 to-transparent pointer-events-none" />
      
      <div
        ref={sectionRef}
        className="max-w-3xl mx-auto text-center opacity-0 scale-95 transition-all duration-1000"
      >
        <div className="mb-8">
          <svg className="w-16 h-16 mx-auto text-gold-500/30" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
          </svg>
        </div>

        <h2 className="font-arabic text-5xl md:text-6xl text-gold-400 mb-8">
          ومن يتوكل على الله
        </h2>

        <div className="mb-8 p-6 border-l-4 border-gold-500 bg-navy-800/30 backdrop-blur-sm rounded-r-2xl">
          <p className="font-arabic text-2xl text-beige-100 mb-4 rtl">
            وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ
          </p>
          <p className="text-beige-100/60 text-sm">
            "And whoever fears Allah, He will make for him a way out and provide for him from where he does not expect. And whoever relies upon Allah, then He is sufficient for him."
            <br />
            <span className="text-gold-400">— Surah At-Talaq (65:2-3)</span>
          </p>
        </div>

        <p className="text-lg text-beige-100/80 leading-relaxed">
          When we place our complete trust in Allah, we find that He becomes enough for us. 
          The worries of this world fade, replaced by a deep sense of peace knowing that 
          the Creator of the heavens and earth is taking care of our affairs.
        </p>

        <p className="font-arabic text-lg text-gold-400/60 mt-6 rtl">
          حسبنا الله ونعم الوكيل
        </p>
      </div>
    </section>
  );
};

export default ReflectionSection;