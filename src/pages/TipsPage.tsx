import React, { useState } from 'react';
import { dailyTips } from '../data/tips';
import { DailyTip } from '../types';

const categoryLabels = {
  care: 'Cuidados',
  curiosity: 'Curiosidades',
  seasonal: 'Sazonal',
  beginner: 'Iniciante',
  advanced: 'Avançado',
};

const categoryColors = {
  care: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  curiosity: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  seasonal: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  beginner: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  advanced: 'bg-red-500/10 text-red-400 border-red-500/20',
};

const TipsPage: React.FC = () => {
  const [filter, setFilter] = useState<DailyTip['category'] | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = filter === 'all' ? dailyTips : dailyTips.filter(t => t.category === filter);

  return (
    <div className="page-container space-y-6">
      <h2 className="section-title flex items-center gap-2">
        <span>💡</span> Dicas e Conteúdos
      </h2>

      <p className="text-sm text-slate-400">
        Aprenda algo novo sobre plantas todos os dias! Conteúdo educativo para todos os níveis.
      </p>

      {/* Filter */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
            filter === 'all' ? 'plant-gradient text-white' : 'glass hover:bg-white/10'
          }`}
        >
          Todas ({dailyTips.length})
        </button>
        {(Object.keys(categoryLabels) as DailyTip['category'][]).map(cat => {
          const count = dailyTips.filter(t => t.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                filter === cat ? 'plant-gradient text-white' : 'glass hover:bg-white/10'
              }`}
            >
              {categoryLabels[cat]} ({count})
            </button>
          );
        })}
      </div>

      {/* Tips Grid */}
      <div className="space-y-3">
        {filtered.map(tip => (
          <button
            key={tip.id}
            onClick={() => setExpandedId(expandedId === tip.id ? null : tip.id)}
            className="w-full glass rounded-2xl p-4 text-left card-hover"
          >
            <div className="flex items-start gap-3">
              <span className="text-3xl">{tip.image}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-sm">{tip.title}</h4>
                  <span className={`badge text-[10px] border ${categoryColors[tip.category]}`}>
                    {categoryLabels[tip.category]}
                  </span>
                </div>
                <p className={`text-sm text-slate-400 leading-relaxed ${expandedId === tip.id ? '' : 'line-clamp-2'}`}>
                  {tip.content}
                </p>
                {expandedId !== tip.id && (
                  <span className="text-xs text-emerald-400 font-semibold mt-1 inline-block">Ler mais</span>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      <p className="text-center text-xs text-slate-600 pb-4">
        {filtered.length} dica{filtered.length !== 1 ? 's' : ''} disponíve{filtered.length !== 1 ? 'is' : 'l'}
      </p>
    </div>
  );
};

export default TipsPage;
