import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface HeroProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetStarted, onLogin }) => {
  const { t } = useLanguage();

  return (
    <div className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://d64gsuwffb70l.cloudfront.net/68f5d61d3e07161689667290_1760941649896_a8a31d9f.webp)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
      </div>
      
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          {t.hero.title}
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200">
          {t.hero.subtitle}
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={onGetStarted}
            className="bg-[#D4AF37] hover:bg-[#B8941F] text-black font-semibold px-8 py-4 rounded-lg text-lg transition-all transform hover:scale-105"
          >
            {t.hero.cta}
          </button>
          <button
            onClick={onLogin}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-lg text-lg border-2 border-white/30 transition-all"
          >
            {t.hero.login}
          </button>
        </div>
      </div>
    </div>
  );
};
