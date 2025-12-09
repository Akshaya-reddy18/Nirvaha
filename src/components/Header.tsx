import React, { useState, useEffect, useRef, createContext } from 'react';
import gsap from 'gsap';
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from 'react-router-dom';

// Context to provide the bounding rect of the header Nirvaha
export const HeaderNirvahaRectContext = createContext<DOMRect | null>(null);

interface HeaderProps {
  onNirvahaClick?: () => void;
  logoSrc?: string;
  logoAlt?: string;
}

const Header: React.FC<HeaderProps> = ({ onNirvahaClick, logoSrc = '/logo.png', logoAlt = 'Nirvaha Logo' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [nirvahaRect, setNirvahaRect] = useState<DOMRect | null>(null);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const nirvahaRef = useRef<HTMLSpanElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 10;
      setIsScrolled(scrolled);
      if (headerRef.current) {
        gsap.to(headerRef.current, {
          backgroundColor: scrolled ? 'rgba(10,15,15,0.7)' : 'rgba(10,15,15,0.3)',
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll as any);
  }, []);

  useEffect(() => {
    const updateRect = () => {
      if (nirvahaRef.current) {
        const rect = nirvahaRef.current.getBoundingClientRect();
        setNirvahaRect(rect);
        if (rect.width && rect.height) {
          console.log('Header Nirvaha rect:', rect);
        }
      }
    };
    updateRect();
    window.addEventListener('resize', updateRect);
    return () => window.removeEventListener('resize', updateRect);
  }, []);

  // Close services dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Features', href: '#' },
    { name: 'Community', href: '/community' },
    { name: 'OTT', href: '/ott' }
  ];

  const serviceFeatures = [
    { name: 'Chatbot', href: '/zenchat' },
    { name: 'Meditation', href: '/guided-meditation' },
    { name: 'Sound Healing', href: '/sound-healing' }
  ];

  const handleLogoClick = () => {
    if (onNirvahaClick) {
      onNirvahaClick();
    } else {
      navigate('/');
    }
  };

  console.log("Header component rendered with user:", user);

  return (
    <HeaderNirvahaRectContext.Provider value={nirvahaRect}>
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-[#00FFC6]/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center">
              <button
                onClick={handleLogoClick}
                className="focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:ring-opacity-50 rounded-xl transition-all duration-300 hover:scale-105 "
                aria-label="Go to home page"
              >
                <img
                  src={logoSrc}
                  alt={logoAlt}
                  className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 object-contain rounded-xl cursor-pointer drop-shadow-lg hover:glow-teal"
                  decoding="async"
                  loading="eager"
                />
              </button>
            </div>
            {/* Desktop Navigation (right-aligned) */}
            <nav className="hidden lg:flex items-center space-x-8 ml-auto">
              {navItems.map((item) =>
                item.name === 'Features' ? (
                  <div key={item.name} className="relative" ref={servicesRef}>
                    <button
                      className="text-white hover:text-[#00FFC6] font-medium text-lg transition-colors duration-300 relative group"
                      onClick={() => setIsServicesOpen(!isServicesOpen)}
                      onMouseEnter={() => setIsServicesOpen(true)}
                    >
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#00FFC6] to-[#1ED5A6] transition-all duration-300 group-hover:w-full"></span>
                    </button>
                    <div 
                      className={`absolute left-0 mt-2 w-56 bg-[#0A0F0F] border border-[#00FFC6]/20 rounded-lg p-2 shadow-xl transition-all duration-300 z-50 ${
                        isServicesOpen 
                          ? 'opacity-100 pointer-events-auto transform translate-y-0' 
                          : 'opacity-0 pointer-events-none transform -translate-y-2'
                      }`}
                      onMouseEnter={() => setIsServicesOpen(true)}
                      onMouseLeave={() => setIsServicesOpen(false)}
                    >
                      <ul className="py-1">
                        {serviceFeatures.map((feature) => (
                          <li key={feature.name}>
                            <a
                              href={feature.href}
                              className="block px-3 py-2 text-white hover:text-[#00FFC6] transition-colors duration-200 rounded-md"
                              onClick={() => setIsServicesOpen(false)}
                            >
                              {feature.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="text-white hover:text-[#00FFC6] font-medium text-lg transition-colors duration-300 relative group"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#00FFC6] to-[#1ED5A6] transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                )
              )}
              </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-4 ml-8">
              <Link to={user ? '/dashboard' : '/login'} className="px-5 py-2.5 rounded-full text-white font-medium bg-gradient-to-r from-[#00FFC6]/10 to-[#1ED5A6]/10 border border-[#00FFC6]/30 hover:from-[#00FFC6]/20 hover:to-[#1ED5A6]/20 hover:border-[#00FFC6]/50 hover:text-[#00FFC6] hover:scale-105 hover:shadow-[0_0_20px_rgba(0,255,198,0.25)] transition-all duration-300">
                {user ? 'Dashboard' : 'Login'}
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-200 hover:text-emerald-300 transition-colors duration-300 hover:bg-white/10"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-gradient-to-br from-slate-900/98 to-emerald-900/98 backdrop-blur-lg shadow-xl border-t border-emerald-500/20">
              <nav className="px-4 py-6 space-y-4">
                {navItems.map((item) =>
                  item.name === 'Features' ? (
                    <div key={item.name} className="space-y-2">
                      <button
                        className="block text-slate-200 hover:text-emerald-300 font-medium text-lg transition-colors duration-300 w-full text-left"
                        onClick={() => setIsServicesOpen(!isServicesOpen)}
                      >
                        {item.name}
                      </button>
                      {isServicesOpen && (
                        <div className="pl-4 space-y-2">
                          {serviceFeatures.map((feature) => (
                            <a
                              key={feature.name}
                              href={feature.href}
                              className="block text-slate-300 hover:text-emerald-300 font-medium text-base transition-colors duration-300"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {feature.name}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="block text-slate-200 hover:text-emerald-300 font-medium text-lg transition-colors duration-300"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )
                )}
                <div className="pt-4 border-t border-emerald-500/20 space-y-3">
                  <Link to={user ? '/dashboard' : '/login'} className="block w-full btn-sacred text-white py-2 text-lg">
                    {user ? 'Dashboard' : 'Login'}
                  </Link>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    </HeaderNirvahaRectContext.Provider>
  );
};

export default Header;