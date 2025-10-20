import React, { useState } from 'react';
import { Vintage } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface QRCodeGeneratorProps {
  vintage: Vintage;
  onPurchase: () => void;
  isPremium: boolean;
}

export const QRCodeGenerator: React.FC<QRCodeGeneratorProps> = ({ vintage, onPurchase, isPremium }) => {
  const { t } = useLanguage();
  const [showPayment, setShowPayment] = useState(false);

  const handleGenerate = () => {
    if (!isPremium) {
      setShowPayment(true);
    } else {
      onPurchase();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-[#722F37] mb-4">{t.vintage.generateQR}</h3>
      
      <div className="bg-gradient-to-br from-[#722F37] to-[#5A2329] rounded-lg p-8 text-white text-center mb-6">
        <div className="text-6xl mb-4">📱</div>
        <p className="text-lg mb-2">Smart QR Code with Geolocation</p>
        <p className="text-sm opacity-80">Displays region-specific regulations automatically</p>
      </div>
      
      {!isPremium && (
        <div className="bg-[#D4AF37]/10 border border-[#D4AF37] rounded-lg p-4 mb-4">
          <p className="text-sm text-gray-700">
            <strong>Premium Feature:</strong> €9.99 per QR code
          </p>
        </div>
      )}
      
      {showPayment && (
        <div className="border-t pt-4 mt-4">
          <p className="text-sm text-gray-600 mb-4">Secure payment via Stripe</p>
          <button
            onClick={onPurchase}
            className="w-full bg-[#D4AF37] hover:bg-[#B8941F] text-black font-semibold py-3 rounded-lg"
          >
            Pay €9.99 & Generate QR Code
          </button>
        </div>
      )}
      
      {isPremium && (
        <button
          onClick={handleGenerate}
          className="w-full bg-[#722F37] hover:bg-[#5A2329] text-white font-semibold py-3 rounded-lg"
        >
          {t.vintage.generateQR}
        </button>
      )}
    </div>
  );
};
