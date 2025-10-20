import React from 'react';
import { Domain } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface DomainCardProps {
  domain: Domain;
  onClick: () => void;
}

export const DomainCard: React.FC<DomainCardProps> = ({ domain, onClick }) => {
  const { language } = useLanguage();

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all hover:shadow-xl"
    >
      <div className="h-48 bg-gradient-to-br from-[#722F37] to-[#5A2329] flex items-center justify-center">
        {domain.image ? (
          <img src={domain.image} alt={domain.name} className="w-full h-full object-cover" />
        ) : (
          <div className="text-white text-6xl">🍷</div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{domain.name}</h3>
        <p className="text-gray-600 mb-2">{domain.country} • {domain.region}</p>
        <p className="text-gray-500 text-sm line-clamp-2">
          {domain.description[language] || domain.description.en || 'No description'}
        </p>
      </div>
    </div>
  );
};
