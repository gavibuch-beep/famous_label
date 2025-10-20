import React from 'react';

const features = [
  {
    icon: '🌍',
    title: { en: 'Global Coverage', fr: 'Couverture Mondiale' },
    description: { en: '25+ wine-producing regions with comprehensive regulatory data', fr: '25+ régions viticoles avec données réglementaires complètes' }
  },
  {
    icon: '📱',
    title: { en: 'Smart QR Codes', fr: 'Codes QR Intelligents' },
    description: { en: 'Geolocation-based compliance information for consumers', fr: 'Informations de conformité géolocalisées pour les consommateurs' }
  },
  {
    icon: '🔄',
    title: { en: 'Multi-Language', fr: 'Multi-Langues' },
    description: { en: 'Support for 6 languages including Chinese', fr: 'Support de 6 langues dont le chinois' }
  },
  {
    icon: '📊',
    title: { en: 'Compliance Tracking', fr: 'Suivi de Conformité' },
    description: { en: 'Real-time status of regulatory requirements', fr: 'Statut en temps réel des exigences réglementaires' }
  },
  {
    icon: '🎥',
    title: { en: 'Rich Media', fr: 'Médias Riches' },
    description: { en: 'Upload images and videos for each wine', fr: 'Téléchargez images et vidéos pour chaque vin' }
  },
  {
    icon: '🏆',
    title: { en: 'Premium Features', fr: 'Fonctionnalités Premium' },
    description: { en: 'Advanced QR generation and analytics', fr: 'Génération QR avancée et analytiques' }
  }
];

export const FeatureSection: React.FC<{ language: string }> = ({ language }) => {
  return (
    <div className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-[#722F37] mb-12">
          {language === 'fr' ? 'Fonctionnalités Principales' : 'Key Features'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all">
              <div className="text-6xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {feature.title[language as keyof typeof feature.title] || feature.title.en}
              </h3>
              <p className="text-gray-600">
                {feature.description[language as keyof typeof feature.description] || feature.description.en}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
