import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Domain } from '../types';

interface CreateDomainModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (domain: Partial<Domain>) => void;
}

export const CreateDomainModal: React.FC<CreateDomainModalProps> = ({ isOpen, onClose, onSave }) => {
  const { t, language } = useLanguage();
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [region, setRegion] = useState('');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      country,
      region,
      description: { [language]: description },
      createdAt: new Date().toISOString()
    });
    onClose();
    setName('');
    setCountry('');
    setRegion('');
    setDescription('');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full p-8 relative max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl">
          ✕
        </button>
        
        <h2 className="text-3xl font-bold text-[#722F37] mb-6">{t.domain.create}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t.domain.name}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#722F37]"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.domain.country}</label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#722F37]"
                required
              >
                <option value="">Select...</option>
                <option value="France">France</option>
                <option value="Italy">Italy</option>
                <option value="Spain">Spain</option>
                <option value="USA">USA</option>
                <option value="Australia">Australia</option>
                <option value="Chile">Chile</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t.domain.region}</label>
              <input
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#722F37]"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t.domain.description}</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#722F37]"
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-[#722F37] hover:bg-[#5A2329] text-white font-semibold py-3 rounded-lg transition-all"
          >
            {t.domain.create}
          </button>
        </form>
      </div>
    </div>
  );
};
