import React from 'react';

interface PricingSectionProps {
  language: string;
  onGetStarted: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ language, onGetStarted }) => {
  const content = {
    en: {
      title: 'Simple, Transparent Pricing',
      free: 'Free',
      premium: 'Premium',
      perMonth: '/month',
      getStarted: 'Get Started',
      features: {
        free: ['Unlimited domains', 'Unlimited wines', 'Basic regulatory database', 'Multi-language support', 'Media uploads'],
        premium: ['Everything in Free', 'QR code generation', 'Advanced analytics', 'Priority support', 'API access', 'Custom branding']
      }
    },
    fr: {
      title: 'Tarification Simple et Transparente',
      free: 'Gratuit',
      premium: 'Premium',
      perMonth: '/mois',
      getStarted: 'Commencer',
      features: {
        free: ['Domaines illimités', 'Vins illimités', 'Base réglementaire', 'Support multilingue', 'Téléchargement médias'],
        premium: ['Tout du Gratuit', 'Génération QR codes', 'Analyses avancées', 'Support prioritaire', 'Accès API', 'Personnalisation']
      }
    }
  };

  const t = content[language as keyof typeof content] || content.en;

  return (
    <div className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-[#722F37] mb-12">{t.title}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white border-2 border-gray-200 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{t.free}</h3>
            <div className="text-4xl font-bold text-[#722F37] mb-6">€0</div>
            <ul className="space-y-3 mb-8">
              {t.features.free.map((feature, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-green-500 text-xl">✓</span>
                  <span className="text-gray-600">{feature}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={onGetStarted}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 rounded-lg transition-all"
            >
              {t.getStarted}
            </button>
          </div>

          <div className="bg-gradient-to-br from-[#722F37] to-[#5A2329] text-white rounded-xl p-8 transform scale-105 shadow-xl">
            <h3 className="text-2xl font-bold mb-2">{t.premium}</h3>
            <div className="text-4xl font-bold mb-1">€29</div>
            <div className="text-sm opacity-80 mb-6">{t.perMonth}</div>
            <ul className="space-y-3 mb-8">
              {t.features.premium.map((feature, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#D4AF37] text-xl">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={onGetStarted}
              className="w-full bg-[#D4AF37] hover:bg-[#B8941F] text-black font-semibold py-3 rounded-lg transition-all"
            >
              {t.getStarted}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
