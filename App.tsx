
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import { Home } from './pages/Home';
import { MenuScanner } from './pages/MenuScanner';
import { MapHelper } from './pages/MapHelper';
import { MedicalChat } from './pages/MedicalChat';
import { EmergencyCards } from './pages/EmergencyCards';
import { CultureChat } from './pages/CultureChat';
import { ImageEditor } from './pages/ImageEditor';
import { ScenarioDetail } from './pages/ScenarioDetail';
import { LanguageSelector } from './components/LanguageSelector';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Loader2 } from 'lucide-react';

const AppContent: React.FC = () => {
  const { currentLanguage, setLanguage, isLoading } = useTheme();

  // Check for API key
  if (!process.env.API_KEY) {
    return (
      <div className="flex items-center justify-center h-screen bg-red-50 p-4 text-center">
        <div className="max-w-md">
            <h1 className="text-2xl font-bold text-danger mb-2">Configuration Error</h1>
            <p className="text-gray-700">Missing API Key. Please ensure <code className="bg-gray-200 px-1 rounded">process.env.API_KEY</code> is set in your environment.</p>
        </div>
      </div>
    );
  }

  // Loading state while checking local storage
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <Loader2 className="animate-spin text-gray-400" size={32} />
      </div>
    );
  }

  // Show Onboarding if language not selected
  if (!currentLanguage) {
    return <LanguageSelector onSelect={setLanguage} />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
        <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl relative">
            <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuScanner />} />
            <Route path="/map" element={<MapHelper />} />
            <Route path="/medical" element={<MedicalChat />} />
            <Route path="/emergency" element={<EmergencyCards />} />
            <Route path="/culture" element={<CultureChat />} />
            <Route path="/editor" element={<ImageEditor />} />
            <Route path="/scenario/:id" element={<ScenarioDetail />} />
            </Routes>
            <BottomNav />
        </div>
      </div>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
