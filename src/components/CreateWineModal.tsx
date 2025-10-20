import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Wine } from '../types';

interface CreateWineModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (wine: Partial<Wine>) => void;
  domainId: string;
}

export const CreateWineModal: React.FC<CreateWineModalProps> = ({ isOpen, onClose, onSave, domainId }) => {
  const { t, language } = useLanguage();
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [region, setRegion] = useState('');
  const [appellation, setAppellation] = useState('');
  const [color, setColor] = useState<'red' | 'white' | 'rose' | 'sparkling' | 'dessert'>('red');
  const [grapeVarieties, setGrapeVarieties] = useState('');
  const [alcoholContent, setAlcoholContent] = useState('13');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      domainId,
      name: { [language]: name },
      country,
      region,
      appellation,
      color,
      grapeVarieties: grapeVarieties.split(',').map(g => g.trim()),
      alcoholContent: parseFloat(alcoholContent),
      description: {},
      images: [],
      videos: [],
      createdAt: new Date().toISOString()
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-3xl w-full p-8 relative max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl">✕</button>
        
        <h2 className="text-3xl font-bold text-[#722F37] mb-6">{t.wine.create}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder={t.wine.name} value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 border rounded-lg" required />
          
          <div className="grid grid-cols-3 gap-4">
            <select value={country} onChange={(e) => setCountry(e.target.value)} className="px-4 py-3 border rounded-lg" required>
              <option value="">Country</option>
              <option value="France">France</option>
              <option value="Italy">Italy</option>
              <option value="Spain">Spain</option>
            </select>
            <input type="text" placeholder="Region" value={region} onChange={(e) => setRegion(e.target.value)} className="px-4 py-3 border rounded-lg" required />
            <input type="text" placeholder={t.wine.appellation} value={appellation} onChange={(e) => setAppellation(e.target.value)} className="px-4 py-3 border rounded-lg" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <select value={color} onChange={(e) => setColor(e.target.value as any)} className="px-4 py-3 border rounded-lg">
              <option value="red">Red</option>
              <option value="white">White</option>
              <option value="rose">Rosé</option>
              <option value="sparkling">Sparkling</option>
              <option value="dessert">Dessert</option>
            </select>
            <input type="number" step="0.1" placeholder={t.wine.alcohol} value={alcoholContent} onChange={(e) => setAlcoholContent(e.target.value)} className="px-4 py-3 border rounded-lg" />
          </div>
          
          <input type="text" placeholder="Grape Varieties (comma-separated)" value={grapeVarieties} onChange={(e) => setGrapeVarieties(e.target.value)} className="w-full px-4 py-3 border rounded-lg" />
          
          <button type="submit" className="w-full bg-[#722F37] hover:bg-[#5A2329] text-white font-semibold py-3 rounded-lg">{t.wine.create}</button>
        </form>
      </div>
    </div>
  );
};
