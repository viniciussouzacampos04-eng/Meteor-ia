import React from 'react';
import { useApp } from '../contexts/AppContext';

const Header: React.FC = () => {
  const { isOnline, dueReminders, setCurrentPage } = useApp();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 plant-gradient rounded-xl flex items-center justify-center text-lg">
              🌿
            </div>
            <span className="font-display text-xl font-extrabold tracking-tight">
              Planta<span className="text-gradient">Care</span>
            </span>
          </button>

          <div className="flex items-center gap-3">
            {!isOnline && (
              <span className="badge bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 text-[10px]">
                Offline
              </span>
            )}

            {dueReminders.length > 0 && (
              <button
                onClick={() => setCurrentPage('care')}
                className="relative p-2 hover:bg-white/5 rounded-xl transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                </svg>
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold flex items-center justify-center">
                  {dueReminders.length}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
