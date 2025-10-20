import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Domain, Wine, Vintage } from '../types';
import { DomainCard } from './DomainCard';
import { WineCard } from './WineCard';
import { VintageCard } from './VintageCard';
import { CreateDomainModal } from './CreateDomainModal';
import { CreateWineModal } from './CreateWineModal';
import { VintageManager } from './VintageManager';
import { VintageDetailView } from './VintageDetailView';
import { LanguageSwitcher } from './LanguageSwitcher';
import { mockDomains, mockWines } from '../data/mockData';

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const [domains, setDomains] = useState<Domain[]>(mockDomains);
  const [wines, setWines] = useState<Wine[]>(mockWines);
  const [vintages, setVintages] = useState<Vintage[]>([]);
  const [showDomainModal, setShowDomainModal] = useState(false);
  const [showWineModal, setShowWineModal] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState<Domain | null>(null);
  const [selectedWine, setSelectedWine] = useState<Wine | null>(null);
  const [selectedVintage, setSelectedVintage] = useState<Vintage | null>(null);
  const [view, setView] = useState<'overview' | 'domains' | 'wines' | 'vintages'>('overview');

  const handleCreateDomain = (domain: Partial<Domain>) => {
    const newDomain: Domain = { id: Date.now().toString(), userId: user!.id, ...domain } as Domain;
    setDomains([...domains, newDomain]);
  };

  const handleCreateWine = (wine: Partial<Wine>) => {
    const newWine: Wine = { id: Date.now().toString(), ...wine } as Wine;
    setWines([...wines, newWine]);
  };

  const handleCreateVintage = (vintage: Partial<Vintage>) => {
    const newVintage: Vintage = { id: Date.now().toString(), ...vintage } as Vintage;
    setVintages([...vintages, newVintage]);
  };

  const handleToggleRequirement = (vintageId: string, regionIndex: number, requirementId: string) => {
    setVintages(vintages.map(v => {
      if (v.id === vintageId) {
        const updatedRegulations = [...v.regulations];
        updatedRegulations[regionIndex] = {
          ...updatedRegulations[regionIndex],
          requirements: updatedRegulations[regionIndex].requirements.map(r =>
            r.id === requirementId ? { ...r, completed: !r.completed } : r
          )
        };
        return { ...v, regulations: updatedRegulations };
      }
      return v;
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-bold text-[#722F37]">🍷 WineCompliance</h1>
            <div className="flex gap-4">
              <button onClick={() => setView('overview')} className={`px-4 py-2 rounded-lg ${view === 'overview' ? 'bg-[#722F37] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>{t.nav.dashboard}</button>
              <button onClick={() => setView('domains')} className={`px-4 py-2 rounded-lg ${view === 'domains' ? 'bg-[#722F37] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>{t.nav.domains}</button>
              <button onClick={() => setView('wines')} className={`px-4 py-2 rounded-lg ${view === 'wines' ? 'bg-[#722F37] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>{t.nav.wines}</button>
              <button onClick={() => setView('vintages')} className={`px-4 py-2 rounded-lg ${view === 'vintages' ? 'bg-[#722F37] text-white' : 'text-gray-600 hover:bg-gray-100'}`}>{t.nav.vintages}</button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <button onClick={logout} className="text-gray-600 hover:text-[#722F37]">{t.nav.logout}</button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {view === 'overview' && (
          <div>
            <h2 className="text-3xl font-bold mb-6">{t.dashboard.welcome}, {user?.name}!</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-lg p-6"><div className="text-4xl mb-2">🏰</div><div className="text-2xl font-bold">{domains.length}</div><div className="text-gray-600">{t.dashboard.domains}</div></div>
              <div className="bg-white rounded-xl shadow-lg p-6"><div className="text-4xl mb-2">🍷</div><div className="text-2xl font-bold">{wines.length}</div><div className="text-gray-600">{t.dashboard.wines}</div></div>
              <div className="bg-white rounded-xl shadow-lg p-6"><div className="text-4xl mb-2">📅</div><div className="text-2xl font-bold">{vintages.length}</div><div className="text-gray-600">{t.dashboard.vintages}</div></div>
              <div className="bg-white rounded-xl shadow-lg p-6"><div className="text-4xl mb-2">✅</div><div className="text-2xl font-bold">87%</div><div className="text-gray-600">{t.dashboard.compliance}</div></div>
            </div>
          </div>
        )}

        {view === 'domains' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold">{t.nav.domains}</h2>
              <button onClick={() => setShowDomainModal(true)} className="bg-[#722F37] hover:bg-[#5A2329] text-white px-6 py-3 rounded-lg font-semibold">{t.dashboard.createDomain}</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {domains.map(domain => <DomainCard key={domain.id} domain={domain} onClick={() => setSelectedDomain(domain)} />)}
            </div>
          </div>
        )}

        {view === 'wines' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold">{t.nav.wines}</h2>
              <button onClick={() => setShowWineModal(true)} disabled={domains.length === 0} className="bg-[#722F37] hover:bg-[#5A2329] text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-50">{t.dashboard.createWine}</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {wines.map(wine => <WineCard key={wine.id} wine={wine} onClick={() => { setSelectedWine(wine); setView('vintages'); }} />)}
            </div>
          </div>
        )}

        {view === 'vintages' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold">{t.nav.vintages}</h2>
            </div>
            {selectedWine && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <VintageManager wine={selectedWine} onCreateVintage={handleCreateVintage} onGenerateQR={(id) => console.log('Generate QR', id)} />
                  <div className="mt-6 space-y-4">
                    {vintages.filter(v => v.wineId === selectedWine.id).map(vintage => (
                      <VintageCard key={vintage.id} vintage={vintage} wineName={selectedWine.name.en} onClick={() => setSelectedVintage(vintage)} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <CreateDomainModal isOpen={showDomainModal} onClose={() => setShowDomainModal(false)} onSave={handleCreateDomain} />
      {domains.length > 0 && <CreateWineModal isOpen={showWineModal} onClose={() => setShowWineModal(false)} onSave={handleCreateWine} domainId={domains[0].id} />}
      {selectedVintage && selectedWine && (
        <VintageDetailView
          vintage={selectedVintage}
          wine={selectedWine}
          onClose={() => setSelectedVintage(null)}
          onToggleRequirement={handleToggleRequirement}
          onGenerateQR={(id) => alert('QR Code generated for vintage ' + id)}
          isPremium={user?.isPremium || false}
        />
      )}
    </div>
  );
};
