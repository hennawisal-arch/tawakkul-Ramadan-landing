import { useEffect, useRef, useState } from 'react';

const formsData = [
  {
    id: 1,
    arabicTitle: 'التوكل في الرزق',
    englishTitle: 'Tawakkul in Rizq',
    description: 'Trusting Allah for provision while taking legitimate means',
    arabicDescription: 'الثقة بالله في الرزق مع الأخذ بالأسباب',
    icon: '🌾'
  },
  {
    id: 2,
    arabicTitle: 'التوكل في الشدة',
    englishTitle: 'Tawakkul in Hardship',
    description: 'Finding peace in difficulty knowing Allah\'s plan is perfect',
    arabicDescription: 'السكينة في الشدة مع اليقين بحكمة الله',
    icon: '🤲'
  },
  {
    id: 3,
    arabicTitle: 'التوكل في القرارات',
    englishTitle: 'Tawakkul in Decisions',
    description: 'Seeking guidance and trusting the outcome',
    arabicDescription: 'طلب الهداية والثقة بالنتيجة',
    icon: '⚖️'
  },
  {
    id: 4,
    arabicTitle: 'التوكل في الانتظار',
    englishTitle: 'Tawakkul in Waiting',
    description: 'Patience and trust during periods of uncertainty',
    arabicDescription: 'الصبر والثقة في فترات الانتظار',
    icon: '⏳'
  },
  {
    id: 5,
    arabicTitle: 'التوكل في الشفاء',
    englishTitle: 'Tawakkul in Healing',
    description: 'Trusting Allah as the ultimate healer',
    arabicDescription: 'الثقة بالله الشافي',
    icon: '💚'
  }
];

const FormsOfTawakkul = () => {
  const sectionRef = useRef(null);
  const [flippedCard, setFlippedCard] = useState(null);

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

    const cards = document.querySelectorAll('.form-card');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="forms" className="relative py-20 px-6" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-arabic text-gold-400 text-center mb-4">
          أشكال التوكل
        </h2>
        <p className="text-center text-beige-100/80 mb-12 max-w-2xl mx-auto">
          Forms of Tawakkul – Different ways we place our trust in Allah
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective">
          {formsData.map((form) => (
            <div
              key={form.id}
              className="form-card opacity-0 translate-y-8 transition-all duration-700 group"
              style={{ transitionDelay: `${form.id * 100}ms` }}
              onMouseEnter={() => setFlippedCard(form.id)}
              onMouseLeave={() => setFlippedCard(null)}
            >
              <div className={`relative w-full h-64 transition-transform duration-500 transform-style-3d ${
                flippedCard === form.id ? 'rotate-y-180' : ''
              }`}>
                {/* Front of card */}
                <div className="absolute inset-0 backface-hidden bg-navy-800/50 backdrop-blur-sm border border-gold-500/20 rounded-2xl p-6 flex flex-col items-center justify-center group-hover:border-gold-500/50 transition-all duration-300">
                  <span className="text-4xl mb-4">{form.icon}</span>
                  <h3 className="font-arabic text-2xl text-gold-400 mb-2 text-center">
                    {form.arabicTitle}
                  </h3>
                  <p className="text-beige-100/80 text-center">
                    {form.englishTitle}
                  </p>
                </div>

                {/* Back of card */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-navy-800/80 backdrop-blur-md border border-gold-500 rounded-2xl p-6 flex flex-col items-center justify-center">
                  <p className="font-arabic text-lg text-gold-400 mb-4 text-center rtl">
                    {form.arabicDescription}
                  </p>
                  <p className="text-beige-100/80 text-center text-sm">
                    {form.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .perspective {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </section>
  );
};

export default FormsOfTawakkul;