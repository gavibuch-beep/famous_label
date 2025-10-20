import React from 'react';
import { Vintage } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface VintageCardProps {
  vintage: Vintage;
  wineName: string;
  onClick: () => void;
}

export const VintageCard: React.FC<VintageCardProps> = ({ vintage, wineName, onClick }) => {
  const { language } = useLanguage();

  const totalRequirements = vintage.regulations.reduce((sum, reg) => sum + reg.requirements.length, 0);
  const completedRequirements = vintage.regulations.reduce(
    (sum, reg) => sum + reg.requirements.filter(r => r.completed).length,
    0
  );
  const complianceRate = totalRequirements > 0 ? Math.round((completedRequirements / totalRequirements) * 100) : 0;

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition-all"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-2xl font-bold text-[#722F37]">{vintage.year}</h3>
          <p className="text-gray-600">{wineName}</p>
        </div>
        {vintage.qrCodeId && (
          <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
            QR Active
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Production Volume:</span>
          <span className="font-semibold">{vintage.productionVolume.toLocaleString()} bottles</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Target Markets:</span>
          <span className="font-semibold">{vintage.regulations.length} regions</span>
        </div>

        <div className="pt-3 border-t">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Compliance Rate</span>
            <span className="text-sm font-bold text-[#722F37]">{complianceRate}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${complianceRate === 100 ? 'bg-green-500' : 'bg-yellow-500'}`}
              style={{ width: `${complianceRate}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
