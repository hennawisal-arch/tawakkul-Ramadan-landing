import { useEffect, useRef, useState } from 'react';

const rewardsData = [
  {
    id: 1,
    arabicTitle: 'الجنة',
    englishTitle: 'Jannah',
    description: 'The ultimate reward for those who place their trust in Allah',
    arabicDescription: 'الجزاء الأعظم للمتوكلين',
    icon: '🏝️',
    verse: 'وَالَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ لَنُبَوِّئَنَّهُم مِّنَ الْجَنَّةِ غُرَفًا',
    verseTranslation: 'But those who have believed and done righteous deeds - We will surely assign to them of Paradise [elevated] chambers',
    surah: 'Surah Al-Ankabut (29:58)'
  },
  {
    id: 2,
    arabicTitle: 'حفظ الله',
    englishTitle: "Allah's Protection",
    description: 'Allah protects those who rely on Him',
    arabicDescription: 'الله يحفظ المتوكلين',
    icon: '🛡️',
    verse: 'اللَّهُ وَلِيُّ الَّذِينَ آمَنُوا',
    verseTranslation: 'Allah is the Ally of those who believe',
    surah: 'Surah Al-Baqarah (2:257)'
  },
  {
    id: 3,
    arabicTitle: 'الرزق الحلال',
    englishTitle: 'Blessed Provision',
    description: 'Provision comes from where you least expect',
    arabicDescription: 'رزق من حيث لا يحتسب',
    icon: '🌾',
    verse: 'وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ',
    verseTranslation: 'And will provide for him from where he does not expect',
    surah: 'Surah At-Talaq (65:3)'
  },
  {
    id: 4,
    arabicTitle: 'السكينة',
    englishTitle: 'Tranquility',
    description: 'Peace descends upon the heart of the one who trusts',
    arabicDescription: 'السكينة تنزل على قلب المتوكل',
    icon: '☮️',
    verse: 'هُوَ الَّذِي أَنزَلَ السَّكِينَةَ فِي قُلُوبِ الْمُؤْمِنِينَ',
    verseTranslation: 'It is He who sent down tranquility into the hearts of the believers',
    surah: 'Surah Al-Fath (48:4)'
  },
  {
    id: 5,
    arabicTitle: 'المغفرة',
    englishTitle: 'Forgiveness',
    description: 'Sins are forgiven through sincere trust and reliance',
    arabicDescription: 'غفران الذنوب بالتوكل الصادق',
    icon: '🕊️',
    verse: 'إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ',
    verseTranslation: 'Indeed, Allah loves those who are constantly repentant and loves those who purify themselves',
    surah: 'Surah Al-Baqarah (2:222)'
  },
  {
    id: 6,
    arabicTitle: 'النصر',
    englishTitle: 'Victory',
    description: 'Success comes from Allah to those who trust Him',
    arabicDescription: 'النصر من الله للمتوكلين',
    icon: '🏆',
    verse: 'إِن يَنصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ',
    verseTranslation: 'If Allah should aid you, no one can overcome you',
    surah: 'Surah Al-Imran (3:160)'
  }
];

const RewardSection = () => {
  const sectionRef = useRef(null);
  const [activeReward, setActiveReward] = useState(null);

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

    const items = document.querySelectorAll('.reward-item');
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="reward" className="relative py-20 px-6 overflow-hidden" ref={sectionRef}>
      {/* Decorative background elements */}
      <div className="absolute inset-0 geometric-pattern opacity-20" />
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-gold-500/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-arabic text-gold-400 mb-4 animate-float">
            جزاء المتوكلين
          </h2>
          <p className="text-xl text-beige-100/80 max-w-2xl mx-auto">
            The Rewards of Tawakkul – What Allah promises those who place their complete trust in Him
          </p>
          <div className="w-24 h-1 bg-gold-500/50 mx-auto mt-6 rounded-full" />
        </div>

        {/* Rewards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rewardsData.map((reward, index) => (
            <div
              key={reward.id}
              className="reward-item opacity-0 translate-y-8 transition-all duration-700 group"
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setActiveReward(reward.id)}
              onMouseLeave={() => setActiveReward(null)}
            >
              <div className="relative h-full bg-gradient-to-br from-navy-800/80 to-navy-900/80 backdrop-blur-sm border border-gold-500/20 rounded-2xl p-6 hover:border-gold-500/50 hover:shadow-2xl hover:shadow-gold-500/10 transition-all duration-500 overflow-hidden">
                
                {/* Glow effect on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br from-gold-500/0 via-gold-500/0 to-gold-500/0 group-hover:from-gold-500/5 group-hover:via-gold-500/5 group-hover:to-transparent transition-all duration-700`} />
                
                {/* Icon with animated background */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gold-500/20 rounded-full blur-xl group-hover:bg-gold-500/30 transition-all duration-500" />
                  <div className="relative text-5xl transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                    {reward.icon}
                  </div>
                </div>

                {/* Titles */}
                <h3 className="font-arabic text-2xl text-gold-400 mb-2 group-hover:text-gold-300 transition-colors">
                  {reward.arabicTitle}
                </h3>
                <h4 className="text-lg text-beige-100 mb-3 font-light">
                  {reward.englishTitle}
                </h4>

                {/* Description */}
                <p className="text-beige-100/70 text-sm mb-4 leading-relaxed">
                  {reward.description}
                </p>
                <p className="font-arabic text-beige-100/50 text-sm mb-4 rtl">
                  {reward.arabicDescription}
                </p>

                {/* Quranic Verse - appears on hover */}
                <div className={`mt-4 p-4 bg-navy-900/50 border border-gold-500/20 rounded-xl transition-all duration-500 transform ${
                  activeReward === reward.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                }`}>
                  <p className="font-arabic text-gold-400/90 text-sm mb-2 rtl leading-loose">
                    {reward.verse}
                  </p>
                  <p className="text-beige-100/60 text-xs italic mb-1">
                    "{reward.verseTranslation}"
                  </p>
                  <p className="text-gold-500/50 text-xs">
                    — {reward.surah}
                  </p>
                </div>

                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-gold-500/30 rounded-tr-2xl group-hover:border-gold-500/70 transition-colors" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-gold-500/30 rounded-bl-2xl group-hover:border-gold-500/70 transition-colors" />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Reward Message */}
        <div className="mt-16 text-center">
          <div className="inline-block p-8 bg-navy-800/30 backdrop-blur-sm border border-gold-500/20 rounded-3xl max-w-3xl mx-auto">
            <p className="font-arabic text-3xl text-gold-400 mb-4 rtl">
              وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ
            </p>
            <p className="text-beige-100/80 text-lg">
              "And whoever relies upon Allah – then He is sufficient for him."
            </p>
            <p className="text-gold-500/60 mt-2">— Surah At-Talaq (65:3)</p>
            
            <div className="mt-6 grid grid-cols-3 gap-4 max-w-md mx-auto">
              <div className="text-center">
                <div className="text-3xl text-gold-400">٧٠٠</div>
                <div className="text-xs text-beige-100/50">fold reward</div>
              </div>
              <div className="text-center">
                <div className="text-3xl text-gold-400">∞</div>
                <div className="text-xs text-beige-100/50">without account</div>
              </div>
              <div className="text-center">
                <div className="text-3xl text-gold-400">✨</div>
                <div className="text-xs text-beige-100/50">special mercy</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RewardSection;