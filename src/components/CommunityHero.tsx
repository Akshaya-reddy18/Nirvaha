import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Zap } from "lucide-react";

const CommunityHero = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleBeginJourney = () => {
    navigate("/login");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-gray-900">
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <div className="space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to Nirvaha
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Experience the harmony of ancient mindfulness and modern AI.
            Nirvaha empowers your mental wellness journey — balancing mind, body, and soul.
          </p>
          
          <button
            onClick={handleBeginJourney}
            className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 text-lg font-semibold text-[#003f3f] rounded-full overflow-hidden transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #8FF0D2 0%, #58C2A5 100%)',
              boxShadow: '0 8px 32px rgba(143, 240, 210, 0.5), 0 4px 16px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              fontFamily: 'Inter, Poppins, sans-serif',
              fontWeight: 600,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 12px 48px rgba(143, 240, 210, 0.7), 0 6px 20px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.5)';
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.filter = 'brightness(1.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(143, 240, 210, 0.5), 0 4px 16px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.4)';
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.filter = 'brightness(1)';
            }}
          >
            <span className="relative z-10">Begin Your Journey</span>
            <Zap size={22} className="relative z-10" />
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.1) 100%)',
              }}
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CommunityHero;
