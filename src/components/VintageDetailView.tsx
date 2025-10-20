import React from 'react';
import { Vintage, Wine } from '../types';
import { RegulatoryDisplay } from './RegulatoryDisplay';
import { QRCodeGenerator } from './QRCodeGenerator';

interface VintageDetailViewProps {
  vintage: Vintage;
  wine: Wine;
  onClose: () => void;
  onToggleRequirement: (vintageId: string, regionIndex: number, requirementId: string) => void;
  onGenerateQR: (vintageId: string) => void;
  isPremium: boolean;
}

export const VintageDetailView: React.FC<VintageDetailViewProps> = ({
  vintage,
  wine,
  onClose,
  onToggleRequirement,
  onGenerateQR,
  isPremium
}) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-xl max-w-5xl w-full p-8 relative my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
        >
          ✕
        </button>

        <div className="mb-8">
          <h2 className="text-4xl font-bold text-[#722F37] mb-2">
            {wine.name.en} - {vintage.year}
          </h2>
          <p className="text-gray-600">
            Production: {vintage.productionVolume.toLocaleString()} bottles
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Regulatory Requirements</h3>
            {vintage.regulations.map((compliance, index) => (
              <RegulatoryDisplay
                key={compliance.region}
                compliance={compliance}
                onToggleRequirement={(reqId) => onToggleRequirement(vintage.id, index, reqId)}
              />
            ))}
          </div>

          <div>
            <QRCodeGenerator
              vintage={vintage}
              onPurchase={() => onGenerateQR(vintage.id)}
              isPremium={isPremium}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
