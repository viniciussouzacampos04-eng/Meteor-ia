import React from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import IdentifyPage from './pages/IdentifyPage';
import DiagnosticPage from './pages/DiagnosticPage';
import MyPlantsPage from './pages/MyPlantsPage';
import DatabasePage from './pages/DatabasePage';
import CarePage from './pages/CarePage';
import CommunityPage from './pages/CommunityPage';
import TipsPage from './pages/TipsPage';

const AppContent: React.FC = () => {
  const { currentPage } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage />;
      case 'identify': return <IdentifyPage />;
      case 'diagnostic': return <DiagnosticPage />;
      case 'my-plants': return <MyPlantsPage />;
      case 'database': return <DatabasePage />;
      case 'care': return <CarePage />;
      case 'community': return <CommunityPage />;
      case 'tips': return <TipsPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>{renderPage()}</main>
      <BottomNav />
    </div>
  );
};

const App: React.FC = () => (
  <AppProvider>
    <AppContent />
  </AppProvider>
);

export default App;
