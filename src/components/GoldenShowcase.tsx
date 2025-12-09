import React from 'react';

const GoldenShowcase: React.FC = () => {
  return (
    <section className="relative w-full py-20 sm:py-28 lg:py-32" style={{ backgroundColor: '#FFF7D6' }}>
      {/* Floating sacred symbols (Om x10, Swastik x10) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
        {/* OM (10) */}
        <span className="absolute text-6xl sm:text-7xl lg:text-8xl" style={{ left: '-10%', top: '10%', color: 'rgba(160, 120, 0, 0.12)' }}>
          <span className="om-float-1">ॐ</span>
        </span>
        <span className="absolute text-5xl sm:text-6xl lg:text-7xl" style={{ left: '20%', top: '70%', color: 'rgba(160, 120, 0, 0.10)' }}>
          <span className="om-float-2">ॐ</span>
        </span>
        <span className="absolute text-6xl sm:text-7xl lg:text-8xl" style={{ left: '55%', top: '-8%', color: 'rgba(160, 120, 0, 0.10)' }}>
          <span className="om-float-3">ॐ</span>
        </span>
        <span className="absolute text-5xl sm:text-6xl lg:text-7xl" style={{ left: '75%', top: '60%', color: 'rgba(160, 120, 0, 0.12)' }}>
          <span className="om-float-4">ॐ</span>
        </span>
        <span className="absolute text-6xl sm:text-7xl lg:text-8xl" style={{ left: '35%', top: '35%', color: 'rgba(160, 120, 0, 0.08)' }}>
          <span className="om-float-5">ॐ</span>
        </span>
        <span className="absolute text-5xl sm:text-6xl lg:text-7xl" style={{ left: '5%', top: '80%', color: 'rgba(160, 120, 0, 0.10)' }}>
          <span className="om-float-6">ॐ</span>
        </span>
        <span className="absolute text-6xl sm:text-7xl lg:text-8xl" style={{ left: '40%', top: '8%', color: 'rgba(160, 120, 0, 0.09)' }}>
          <span className="om-float-7">ॐ</span>
        </span>
        <span className="absolute text-5xl sm:text-6xl lg:text-7xl" style={{ left: '88%', top: '20%', color: 'rgba(160, 120, 0, 0.08)' }}>
          <span className="om-float-8">ॐ</span>
        </span>
        <span className="absolute text-6xl sm:text-7xl lg:text-8xl" style={{ left: '62%', top: '78%', color: 'rgba(160, 120, 0, 0.10)' }}>
          <span className="om-float-9">ॐ</span>
        </span>
        <span className="absolute text-5xl sm:text-6xl lg:text-7xl" style={{ left: '28%', top: '12%', color: 'rgba(160, 120, 0, 0.12)' }}>
          <span className="om-float-10">ॐ</span>
        </span>

        {/* Swastik (10) */}
        <span className="absolute text-4xl sm:text-5xl lg:text-6xl" style={{ left: '12%', top: '18%', color: 'rgba(160, 120, 0, 0.10)' }}>
          <span className="swa-float-1">卍</span>
        </span>
        <span className="absolute text-5xl sm:text-6xl lg:text-7xl" style={{ left: '48%', top: '48%', color: 'rgba(160, 120, 0, 0.08)' }}>
          <span className="swa-float-2">卍</span>
        </span>
        <span className="absolute text-4xl sm:text-5xl lg:text-6xl" style={{ left: '82%', top: '32%', color: 'rgba(160, 120, 0, 0.12)' }}>
          <span className="swa-float-3">卍</span>
        </span>
        <span className="absolute text-5xl sm:text-6xl lg:text-7xl" style={{ left: '3%', top: '40%', color: 'rgba(160, 120, 0, 0.10)' }}>
          <span className="swa-float-4">卍</span>
        </span>
        <span className="absolute text-4xl sm:text-5xl lg:text-6xl" style={{ left: '68%', top: '10%', color: 'rgba(160, 120, 0, 0.09)' }}>
          <span className="swa-float-5">卍</span>
        </span>
        <span className="absolute text-4xl sm:text-5xl lg:text-6xl" style={{ left: '22%', top: '58%', color: 'rgba(160, 120, 0, 0.08)' }}>
          <span className="swa-float-6">卍</span>
        </span>
        <span className="absolute text-5xl sm:text-6xl lg:text-7xl" style={{ left: '90%', top: '68%', color: 'rgba(160, 120, 0, 0.10)' }}>
          <span className="swa-float-7">卍</span>
        </span>
        <span className="absolute text-4xl sm:text-5xl lg:text-6xl" style={{ left: '58%', top: '88%', color: 'rgba(160, 120, 0, 0.12)' }}>
          <span className="swa-float-8">卍</span>
        </span>
        <span className="absolute text-5xl sm:text-6xl lg:text-7xl" style={{ left: '40%', top: '26%', color: 'rgba(160, 120, 0, 0.09)' }}>
          <span className="swa-float-9">卍</span>
        </span>
        <span className="absolute text-4xl sm:text-5xl lg:text-6xl" style={{ left: '10%', top: '92%', color: 'rgba(160, 120, 0, 0.08)' }}>
          <span className="swa-float-10">卍</span>
        </span>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Floating curved container (enlarged for greater diagonal length) */}
        <div className="mx-auto w-full md:w-[92%] lg:w-[85%] rounded-[2rem] bg-white/90 shadow-2xl border border-yellow-200/60 relative overflow-hidden">
          {/* Soft aura */}
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl" style={{ background: 'rgba(255, 223, 128, 0.25)' }} />
          <div className="absolute -bottom-32 -right-32 w-[28rem] h-[28rem] rounded-full blur-3xl" style={{ background: 'rgba(255, 210, 96, 0.25)' }} />

          <div className="relative z-[1] p-5 sm:p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              {/* Left: Inner curved rectangle with video */}
              <div className="w-full">
                <div className="rounded-2xl bg-[#FFF1B8] border border-yellow-300/60 shadow-xl overflow-hidden">
                  {/* 16:9 video */}
                  <div className="w-full" style={{ aspectRatio: '16 / 9' }}>
                    <video
                      className="w-full h-full object-cover"
                      src="/canva3.mp4"
                      controls
                      playsInline
                      preload="metadata"
                      muted
                    />
                  </div>
                </div>
              </div>

              {/* Right: Content related to the video */}
              <div className="w-full">
                <h3 className="font-title text-3xl sm:text-4xl font-semibold text-[#0A0F0F] mb-4">
                  Guided Spiritual Healing Journey
                </h3>
                <p className="text-[#333] text-base sm:text-lg leading-relaxed mb-6">
                  Immerse yourself in a serene experience blending ancient mindfulness with modern guidance. This session
                  introduces breathing awareness and gentle visualization to calm the mind and restore inner balance.
                </p>
                <ul className="space-y-2 text-[#4a4a4a] text-sm sm:text-base">
                  <li>• What you’ll learn: Breath focus, grounding, and body relaxation</li>
                  <li>• Best time: Early morning or before bedtime</li>
                  <li>• Suggested setup: Quiet room, dim lights, comfortable seat</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Local animation styles */}
      <style>{`
        @keyframes omDrift1 {
          0% { transform: translateX(0) translateY(0) rotate(0deg); }
          50% { transform: translateX(40vw) translateY(-3vh) rotate(6deg); }
          100% { transform: translateX(80vw) translateY(2vh) rotate(-6deg); }
        }
        @keyframes omDrift2 {
          0% { transform: translateX(0) translateY(0) rotate(0deg); }
          50% { transform: translateX(-25vw) translateY(-4vh) rotate(-5deg); }
          100% { transform: translateX(-50vw) translateY(3vh) rotate(5deg); }
        }
        @keyframes omDrift3 {
          0% { transform: translateX(0) translateY(0) rotate(0deg); }
          50% { transform: translateX(30vw) translateY(5vh) rotate(8deg); }
          100% { transform: translateX(60vw) translateY(-3vh) rotate(-8deg); }
        }
        @keyframes omDrift4 {
          0% { transform: translateX(0) translateY(0) rotate(0deg); }
          50% { transform: translateX(-35vw) translateY(3vh) rotate(7deg); }
          100% { transform: translateX(-70vw) translateY(-4vh) rotate(-7deg); }
        }
        @keyframes omDrift5 {
          0% { transform: translateX(0) translateY(0) rotate(0deg); }
          50% { transform: translateX(20vw) translateY(-2vh) rotate(-4deg); }
          100% { transform: translateX(40vw) translateY(4vh) rotate(4deg); }
        }
        .om-float-1 { display: inline-block; animation: omDrift1 28s linear infinite; }
        .om-float-2 { display: inline-block; animation: omDrift2 36s linear infinite; }
        .om-float-3 { display: inline-block; animation: omDrift3 32s linear infinite; }
        .om-float-4 { display: inline-block; animation: omDrift4 40s linear infinite; }
        .om-float-5 { display: inline-block; animation: omDrift5 34s linear infinite; }
        .om-float-6 { display: inline-block; animation: omDrift2 38s linear infinite; animation-delay: 1.5s; }
        .om-float-7 { display: inline-block; animation: omDrift4 42s linear infinite; animation-delay: 0.8s; }
        .om-float-8 { display: inline-block; animation: omDrift1 35s linear infinite; animation-delay: 2s; }
        .om-float-9 { display: inline-block; animation: omDrift3 39s linear infinite; animation-delay: 1.2s; }
        .om-float-10 { display: inline-block; animation: omDrift5 37s linear infinite; animation-delay: 0.4s; }

        /* Reuse drift paths for swastik with slight timing differences */
        .swa-float-1 { display: inline-block; animation: omDrift4 44s linear infinite; animation-delay: 0.6s; }
        .swa-float-2 { display: inline-block; animation: omDrift1 33s linear infinite; animation-delay: 1.1s; }
        .swa-float-3 { display: inline-block; animation: omDrift2 41s linear infinite; animation-delay: 1.8s; }
        .swa-float-4 { display: inline-block; animation: omDrift5 36s linear infinite; animation-delay: 0.9s; }
        .swa-float-5 { display: inline-block; animation: omDrift3 45s linear infinite; animation-delay: 1.3s; }
        .swa-float-6 { display: inline-block; animation: omDrift1 39s linear infinite; animation-delay: 2.2s; }
        .swa-float-7 { display: inline-block; animation: omDrift2 34s linear infinite; animation-delay: 0.5s; }
        .swa-float-8 { display: inline-block; animation: omDrift5 42s linear infinite; animation-delay: 1.7s; }
        .swa-float-9 { display: inline-block; animation: omDrift4 37s linear infinite; animation-delay: 1.9s; }
        .swa-float-10 { display: inline-block; animation: omDrift3 35s linear infinite; animation-delay: 0.7s; }
      `}</style>
    </section>
  );
};

export default GoldenShowcase;


