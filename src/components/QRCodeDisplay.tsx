import React, { useEffect, useState } from 'react';
import { Vintage, Wine } from '../types';
import { regulatoryData } from '../data/regulations';

interface QRCodeDisplayProps {
  vintage: Vintage;
  wine: Wine;
}

export const QRCodeDisplay: React.FC<QRCodeDisplayProps> = ({ vintage, wine }) => {
  const [userRegion, setUserRegion] = useState<string>('EU');
  const [language, setLanguage] = useState<'en' | 'fr'>('en');

  useEffect(() => {
    // Simulate geolocation detection
    const detectRegion = () => {
      // In real implementation, this would use IP geolocation API
      const regions = ['EU', 'USA', 'China'];
      const detected = regions[Math.floor(Math.random() * regions.length)];
      setUserRegion(detected);
    };
    detectRegion();
  }, []);

  const regionCompliance = vintage.regulations.find(r => r.region === userRegion);
  const requirements = regionCompliance 
    ? regionCompliance.requirements 
    : regulatoryData[userRegion as keyof typeof regulatoryData] || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#722F37] to-[#5A2329] p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#722F37] mb-2">
            {wine.name[language] || wine.name.en}
          </h1>
          <p className="text-xl text-gray-600">{vintage.year}</p>
          <p className="text-sm text-gray-500 mt-2">
            Regulatory information for: <strong>{userRegion}</strong>
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            {language === 'fr' ? 'Exigences Réglementaires' : 'Regulatory Requirements'}
          </h2>
          
          {requirements.map((req: any) => (
            <div key={req.id} className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-1">
                {req.name[language] || req.name.en}
              </h3>
              <p className="text-sm text-gray-600">
                {req.description[language] || req.description.en}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t">
          <h3 className="font-bold text-gray-800 mb-3">
            {language === 'fr' ? 'Informations sur le Vin' : 'Wine Information'}
          </h3>
          <div className="space-y-2 text-sm">
            <p><strong>Appellation:</strong> {wine.appellation}</p>
            <p><strong>Color:</strong> {wine.color}</p>
            <p><strong>Alcohol:</strong> {wine.alcoholContent}%</p>
            <p><strong>Grapes:</strong> {wine.grapeVarieties.join(', ')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
