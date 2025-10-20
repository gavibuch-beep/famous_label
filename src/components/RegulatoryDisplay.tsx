import React, { useState } from 'react';
import { RegulatoryCompliance } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface RegulatoryDisplayProps {
  compliance: RegulatoryCompliance;
  onToggleRequirement: (requirementId: string) => void;
}

export const RegulatoryDisplay: React.FC<RegulatoryDisplayProps> = ({ compliance, onToggleRequirement }) => {
  const { language } = useLanguage();
  const [expanded, setExpanded] = useState(true);

  const completedCount = compliance.requirements.filter(r => r.completed).length;
  const totalCount = compliance.requirements.length;
  const percentage = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-4">
      <div 
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div>
          <h3 className="text-xl font-bold text-gray-800">{compliance.region}</h3>
          <p className="text-sm text-gray-600">{completedCount} / {totalCount} requirements completed</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-32 bg-gray-200 rounded-full h-3">
            <div 
              className="bg-green-500 h-3 rounded-full transition-all"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <span className="text-2xl">{expanded ? '▼' : '▶'}</span>
        </div>
      </div>

      {expanded && (
        <div className="mt-6 space-y-3">
          {compliance.requirements.map((req) => (
            <div key={req.id} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
              <input
                type="checkbox"
                checked={req.completed}
                onChange={() => onToggleRequirement(req.id)}
                className="mt-1 w-5 h-5 text-[#722F37] rounded"
              />
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800">
                  {req.name[language] || req.name.en}
                  {req.mandatory && <span className="ml-2 text-red-500 text-xs">*Required</span>}
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  {req.description[language] || req.description.en}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
