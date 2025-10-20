import React, { useState } from 'react';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import { LanguageProvider, useLanguage } from '../contexts/LanguageContext';
import { Hero } from './Hero';
import { AuthModal } from './AuthModal';
import { Dashboard } from './Dashboard';
import { LanguageSwitcher } from './LanguageSwitcher';
import { FeatureSection } from './FeatureSection';
import { PricingSection } from './PricingSection';
import { RegionalCoverage } from './RegionalCoverage';
import { Footer } from './Footer';

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const { language } = useLanguage();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const handleGetStarted = () => {
    setAuthMode('register');
    setShowAuthModal(true);
  };

  const handleLogin = () => {
    setAuthMode('login');
    setShowAuthModal(true);
  };

  if (user) {
    return <Dashboard />;
  }

  return (
    <div className="min-h-screen bg-white">
      <nav className="absolute top-0 left-0 right-0 z-20 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">🍷 WineCompliance</h1>
          <LanguageSwitcher />
        </div>
      </nav>

      <Hero onGetStarted={handleGetStarted} onLogin={handleLogin} />
      <FeatureSection language={language} />
      <RegionalCoverage language={language} />
      <PricingSection language={language} onGetStarted={handleGetStarted} />
      <Footer />

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        mode={authMode}
      />
    </div>
  );
};

export default function AppLayout() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </AuthProvider>
  );
}

