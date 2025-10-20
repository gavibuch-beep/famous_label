import React, { useState } from 'react';
import { Vintage, Wine } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { regulatoryData } from '../data/regulations';

interface VintageManagerProps {
  wine: Wine;
  onCreateVintage: (vintage: Partial<Vintage>) => void;
  onGenerateQR: (vintageId: string) => void;
}

export const VintageManager: React.FC<VintageManagerProps> = ({ wine, onCreateVintage, onGenerateQR }) => {
  const { t, language } = useLanguage();
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [volume, setVolume] = useState('');
  const [selectedRegions, setSelectedRegions] = useState<string[]>(['EU']);

  const handleCreate = () => {
    const regulations = selectedRegions.map(region => ({
      region,
      requirements: regulatoryData[region as keyof typeof regulatoryData].map(req => ({
        ...req,
        completed: false
      })),
      status: 'incomplete' as const
    }));

    onCreateVintage({
      wineId: wine.id,
      year: parseInt(year),
      productionVolume: parseInt(volume),
      bottlingDate: new Date().toISOString(),
      regulations,
      createdAt: new Date().toISOString()
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold text-[#722F37] mb-6">{t.vintage.create}</h3>
      
      <div className="space-y-4 mb-6">
        <input
          type="number"
          placeholder={t.vintage.year}
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="w-full px-4 py-3 border rounded-lg"
        />
        <input
          type="number"
          placeholder={t.vintage.volume + ' (bottles)'}
          value={volume}
          onChange={(e) => setVolume(e.target.value)}
          className="w-full px-4 py-3 border rounded-lg"
        />
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Target Markets</label>
          <div className="space-y-2">
            {Object.keys(regulatoryData).map(region => (
              <label key={region} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedRegions.includes(region)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedRegions([...selectedRegions, region]);
                    } else {
                      setSelectedRegions(selectedRegions.filter(r => r !== region));
                    }
                  }}
                  className="w-4 h-4 text-[#722F37]"
                />
                <span>{region}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
      
      <button
        onClick={handleCreate}
        className="w-full bg-[#722F37] hover:bg-[#5A2329] text-white font-semibold py-3 rounded-lg"
      >
        {t.vintage.create}
      </button>
    </div>
  );
};
