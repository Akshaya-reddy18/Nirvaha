import React, { useEffect, useState } from 'react';

type ServiceCard = {
  key: string;
  title: string;
  summary: string;
  link: string;
  video?: string;
};

const cards: ServiceCard[] = [
  {
    key: 'zenchat',
    title: 'ZenChat',
    summary: 'Personalized AI Wellness Chatbot for emotional healing and mindfulness.',
    link: '/zenchat',
  },
  {
    key: 'meditation',
    title: 'Meditation',
    summary: 'Guided sessions to restore inner balance and clarity.',
    link: '/guided-meditation',
  },
  {
    key: 'sound',
    title: 'Sound Healing',
    summary: 'Ancient frequency-based therapy using traditional instruments.',
    link: '/sound-healing',
  },
  {
    key: 'personal',
    title: 'Personalized Sessions',
    summary: 'One-on-one sessions tailored to your mental and physical well-being.',
    link: '/personalized-sessions',
  },
  // 3 extra floating cards
  { key: 'focus', title: 'Breath Focus', summary: 'Short breath awareness practice for instant calm.', link: '/guided-meditation' },
  { key: 'sleep', title: 'Sleep Relax', summary: 'Soft body-scan to ease into deep sleep.', link: '/guided-meditation' },
  { key: 'energy', title: 'Energy Tune', summary: 'Gentle sound-tones to refresh mind and body.', link: '/sound-healing' },
];

const ServicesShowcase: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % cards.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  const current = cards[index];

  return (
    <section className="relative w-full py-16 sm:py-20 lg:py-24" style={{ background: 'linear-gradient(180deg, #FFFDF6 0%, #FFF7E3 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="font-title text-3xl sm:text-4xl text-[#0A0F0F]">Services</h2>
          <p className="text-[#4a4a4a] mt-2">Gentle tools to guide your inner journey</p>
        </div>

        <div className="relative mx-auto w-full md:w-[85%] lg:w-[75%]">
          <div className="rounded-[1.5rem] bg-white/90 border border-yellow-200/60 shadow-xl p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Thumbnail/animation placeholder */}
              <div className="rounded-2xl bg-[#FFF1B8] border border-yellow-300/60 h-56 sm:h-64 lg:h-72 shadow-md overflow-hidden">
                {/* For now, just a placeholder gradient */}
                <div className="w-full h-full bg-gradient-to-br from-yellow-100 to-white" />
              </div>
              {/* Content */}
              <div>
                <h3 className="font-title text-2xl sm:text-3xl text-[#0A0F0F] mb-2">{current.title}</h3>
                <p className="text-[#333] text-base sm:text-lg mb-6">{current.summary}</p>
                <div className="flex justify-end">
                  <a
                    href={current.link}
                    className="px-5 py-2 rounded-full text-[#0A0F0F] bg-gradient-to-r from-[#fff] to-[#fff] border border-yellow-300/60 hover:shadow-[0_0_24px_rgba(255,210,96,0.35)] transition-all"
                  >
                    Explore →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Small floating indicators/cards (optional visuals) */}
          <div className="absolute -top-6 -left-6 w-10 h-10 rounded-xl bg-white/70 border border-yellow-200/60 shadow" />
          <div className="absolute -bottom-6 -right-6 w-12 h-12 rounded-2xl bg-white/70 border border-yellow-200/60 shadow" />
        </div>
      </div>
    </section>
  );
};

export default ServicesShowcase;


