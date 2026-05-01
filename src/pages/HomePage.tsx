import React from 'react';
import { useApp } from '../contexts/AppContext';

const HomePage: React.FC = () => {
  const { setCurrentPage, dailyTip, dueReminders, identifiedPlants, isOnline } = useApp();

  return (
    <div className="page-container space-y-8">
      {/* Hero Section */}
      <section className="text-center pt-8 pb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6 animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">
            Plataforma Inteligente de Plantas
          </span>
        </div>

        <h1 className="font-display text-4xl md:text-6xl font-extrabold tracking-tight mb-4 leading-[1.1]">
          Cuide das suas plantas{' '}
          <span className="text-gradient italic">com inteligência</span>
        </h1>

        <p className="max-w-xl mx-auto text-slate-400 mb-8 leading-relaxed">
          Identifique, diagnostique e cuide de todas as suas plantas com tecnologia avançada.
          Tudo o que você precisa em um só lugar.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button onClick={() => setCurrentPage('identify')} className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
            Identificar Planta
          </button>
          <button onClick={() => setCurrentPage('diagnostic')} className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            Diagnóstico
          </button>
        </div>
      </section>

      {/* Due Reminders */}
      {dueReminders.length > 0 && (
        <section className="glass rounded-2xl p-5 border-emerald-500/20 animate-slide-up">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold flex items-center gap-2">
              <span className="text-lg">🔔</span> Cuidados Pendentes
            </h3>
            <button onClick={() => setCurrentPage('care')} className="text-emerald-400 text-sm font-semibold hover:underline">
              Ver todos
            </button>
          </div>
          <div className="space-y-2">
            {dueReminders.slice(0, 3).map(r => (
              <div key={r.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                <span className="text-lg">
                  {r.type === 'water' ? '💧' : r.type === 'fertilize' ? '🧪' : r.type === 'prune' ? '✂️' : '🔄'}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{r.plantName}</p>
                  <p className="text-xs text-slate-400">
                    {r.type === 'water' ? 'Regar' : r.type === 'fertilize' ? 'Adubar' : r.type === 'prune' ? 'Podar' : 'Girar vaso'}
                  </p>
                </div>
                <span className="badge-warning text-[10px]">Pendente</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Daily Tip */}
      <section className="glass rounded-2xl p-5 animate-slide-up">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold flex items-center gap-2">
            <span className="text-lg">💡</span> Dica do Dia
          </h3>
          <button onClick={() => setCurrentPage('tips')} className="text-emerald-400 text-sm font-semibold hover:underline">
            Mais dicas
          </button>
        </div>
        <div className="flex gap-4 items-start">
          <span className="text-4xl">{dailyTip.image}</span>
          <div>
            <h4 className="font-bold text-sm mb-1">{dailyTip.title}</h4>
            <p className="text-sm text-slate-400 leading-relaxed">{dailyTip.content}</p>
          </div>
        </div>
      </section>

      {/* Quick Actions Grid */}
      <section>
        <h3 className="section-title text-xl">Ações Rápidas</h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { page: 'identify' as const, icon: '📸', label: 'Identificar', desc: 'Plantas, flores e cogumelos' },
            { page: 'diagnostic' as const, icon: '🔬', label: 'Diagnosticar', desc: 'Doenças e pragas' },
            { page: 'care' as const, icon: '💧', label: 'Cuidados', desc: 'Lembretes e guias' },
            { page: 'database' as const, icon: '📚', label: 'Enciclopédia', desc: 'Base de dados completa' },
            { page: 'my-plants' as const, icon: '🌿', label: 'Minhas Plantas', desc: `${identifiedPlants.length} identificadas` },
            { page: 'community' as const, icon: '👥', label: 'Comunidade', desc: 'Compartilhe e aprenda' },
          ].map(action => (
            <button
              key={action.page}
              onClick={() => setCurrentPage(action.page)}
              className="glass rounded-2xl p-4 text-left card-hover group"
            >
              <span className="text-2xl mb-2 block group-hover:scale-110 transition-transform">{action.icon}</span>
              <p className="font-bold text-sm">{action.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{action.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Offline Mode Banner */}
      {!isOnline && (
        <section className="glass rounded-2xl p-4 border-yellow-500/20">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📡</span>
            <div>
              <h4 className="font-bold text-sm text-yellow-400">Modo Offline Ativo</h4>
              <p className="text-xs text-slate-400">
                Funcionalidades básicas disponíveis. Conecte-se para identificação por IA e conteúdo atualizado.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Stats */}
      <section className="grid grid-cols-3 gap-3 pb-4">
        <div className="glass rounded-2xl p-4 text-center">
          <p className="text-2xl font-extrabold text-gradient">{identifiedPlants.length}</p>
          <p className="text-xs text-slate-400 mt-1">Plantas</p>
        </div>
        <div className="glass rounded-2xl p-4 text-center">
          <p className="text-2xl font-extrabold text-gradient">20+</p>
          <p className="text-xs text-slate-400 mt-1">Espécies</p>
        </div>
        <div className="glass rounded-2xl p-4 text-center">
          <p className="text-2xl font-extrabold text-gradient">20</p>
          <p className="text-xs text-slate-400 mt-1">Dicas</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
