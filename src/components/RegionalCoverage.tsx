import React from 'react';

const regions = [
  { name: 'European Union', flag: '🇪🇺', requirements: 15 },
  { name: 'United States', flag: '🇺🇸', requirements: 12 },
  { name: 'China', flag: '🇨🇳', requirements: 18 },
  { name: 'Australia', flag: '🇦🇺', requirements: 10 },
  { name: 'Canada', flag: '🇨🇦', requirements: 11 },
  { name: 'Japan', flag: '🇯🇵', requirements: 14 },
  { name: 'United Kingdom', flag: '🇬🇧', requirements: 13 },
  { name: 'Switzerland', flag: '🇨🇭', requirements: 16 },
  { name: 'Brazil', flag: '🇧🇷', requirements: 9 },
  { name: 'South Africa', flag: '🇿🇦', requirements: 8 },
  { name: 'New Zealand', flag: '🇳🇿', requirements: 10 },
  { name: 'Argentina', flag: '🇦🇷', requirements: 7 }
];

export const RegionalCoverage: React.FC<{ language: string }> = ({ language }) => {
  const title = language === 'fr' ? 'Couverture Réglementaire Mondiale' : 'Global Regulatory Coverage';
  const subtitle = language === 'fr' 
    ? 'Données de conformité pour les principaux marchés vinicoles'
    : 'Compliance data for major wine markets worldwide';

  return (
    <div className="bg-gradient-to-br from-[#722F37] to-[#5A2329] py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-white mb-4">{title}</h2>
        <p className="text-center text-gray-300 mb-12 text-lg">{subtitle}</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {regions.map((region, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all cursor-pointer"
            >
              <div className="text-5xl mb-3">{region.flag}</div>
              <h3 className="text-white font-semibold mb-2 text-sm">{region.name}</h3>
              <p className="text-[#D4AF37] text-xs">{region.requirements} requirements</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
