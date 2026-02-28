import { useEffect, useRef } from 'react';

const fruitsData = [
  {
    arabic: 'طمأنينة',
    english: 'Inner Peace',
    description: 'A heart at peace with Allah\'s decree',
    arabicDescription: 'قلب مطمئن بقضاء الله',
    icon: '🕊️'
  },
  {
    arabic: 'قوة في الشدة',
    english: 'Strength in Difficulty',
    description: 'Finding strength through reliance on Allah',
    arabicDescription: 'قوة من خلال التوكل على الله',
    icon: '💪'
  },
  {
    arabic: 'بركة',
    english: 'Barakah',
    description: 'Divine blessings in all aspects of life',
    arabicDescription: 'بركة إلهية في جميع جوانب الحياة',
    icon: '✨'
  },
  {
    arabic: 'فرج بعد الشدة',
    english: 'Relief after Hardship',
    description: 'With hardship comes ease',
    arabicDescription: 'إن مع العسر يسرا',
    icon: '🌟'
  },
  {
    arabic: 'إيمان قوي',
    english: 'Stronger Imaan',
    description: 'Deepening of faith through trust',
    arabicDescription: 'تعميق الإيمان من خلال الثقة',
    icon: '🤍'
  }
];

const FruitsSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
          }
        });
      },
      { threshold: 0.1 }
    );

    const items = document.querySelectorAll('.fruit-item');
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="fruits" className="relative py-20 px-6" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-arabic text-gold-400 text-center mb-4">
          ثمار التوكل
        </h2>
        <p className="text-center text-beige-100/80 mb-12">
          Fruits of Tawakkul – The beautiful outcomes of placing trust in Allah
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fruitsData.map((fruit, index) => (
            <div
              key={index}
              className="fruit-item opacity-0 translate-y-8 transition-all duration-700 bg-gradient-to-br from-navy-800/50 to-navy-900/50 backdrop-blur-sm border border-gold-500/20 rounded-xl p-6 hover:border-gold-500/50 hover:shadow-lg hover:shadow-gold-500/10 transition-all group"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                {fruit.icon}
              </div>
              <h3 className="font-arabic text-2xl text-gold-400 mb-2">
                {fruit.arabic}
              </h3>
              <h4 className="text-lg text-beige-100 mb-3">
                {fruit.english}
              </h4>
              <p className="text-beige-100/60 text-sm mb-2">
                {fruit.description}
              </p>
              <p className="font-arabic text-beige-100/40 text-sm rtl">
                {fruit.arabicDescription}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FruitsSection;