import React from 'react';
import { Wine } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface WineCardProps {
  wine: Wine;
  onClick: () => void;
}

const colorMap = {
  red: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-300' },
  white: { bg: 'bg-yellow-50', text: 'text-yellow-800', border: 'border-yellow-300' },
  rose: { bg: 'bg-pink-100', text: 'text-pink-800', border: 'border-pink-300' },
  sparkling: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300' },
  dessert: { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-300' }
};

export const WineCard: React.FC<WineCardProps> = ({ wine, onClick }) => {
  const { language } = useLanguage();
  const colors = colorMap[wine.color];

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all hover:shadow-xl"
    >
      <div className="h-56 bg-gray-100 flex items-center justify-center p-4">
        {wine.images[0] ? (
          <img src={wine.images[0]} alt={wine.name[language] || wine.name.en} className="h-full object-contain" />
        ) : (
          <div className="text-gray-400 text-7xl">🍾</div>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-2">{wine.name[language] || wine.name.en}</h3>
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${colors.bg} ${colors.text} border ${colors.border} mb-3`}>
          {wine.color.toUpperCase()}
        </span>
        <p className="text-sm text-gray-600 mb-1">{wine.appellation}</p>
        <p className="text-sm text-gray-500">{wine.alcoholContent}% ABV</p>
      </div>
    </div>
  );
};
