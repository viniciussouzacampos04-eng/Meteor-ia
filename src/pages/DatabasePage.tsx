import React, { useState, useMemo } from 'react';
import { plantDatabase, categoryLabels, categoryIcons } from '../data/plantDatabase';
import { Plant, PlantCategory } from '../types';
import ToxicityBadge, { ToxicityBanner } from '../components/ToxicityBadge';

const lightLabels = { low: 'Pouca luz', medium: 'Luz indireta', bright: 'Luz forte', direct: 'Sol direto' };
const humidityLabels = { low: 'Baixa', medium: 'Média', high: 'Alta' };

const DatabasePage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PlantCategory | 'all'>('all');
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(plantDatabase.map(p => p.category)));
    return cats.sort();
  }, []);

  const filteredPlants = useMemo(() => {
    return plantDatabase.filter(plant => {
      const matchesSearch = search === '' ||
        plant.name.toLowerCase().includes(search.toLowerCase()) ||
        plant.scientificName.toLowerCase().includes(search.toLowerCase()) ||
        plant.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || plant.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  if (selectedPlant) {
    return (
      <div className="page-container space-y-4 animate-slide-up">
        <button
          onClick={() => setSelectedPlant(null)}
          className="text-emerald-400 text-sm font-semibold hover:underline flex items-center gap-1"
        >
          ← Voltar à Enciclopédia
        </button>

        <div className="glass rounded-2xl p-5">
          <div className="flex items-start gap-3 mb-4">
            <span className="text-5xl">{selectedPlant.image}</span>
            <div className="flex-1">
              <h2 className="text-2xl font-extrabold">{selectedPlant.name}</h2>
              <p className="text-sm text-slate-400 italic">{selectedPlant.scientificName}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="badge bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px]">
                  {categoryIcons[selectedPlant.category]} {categoryLabels[selectedPlant.category]}
                </span>
                <span className="badge bg-white/5 text-slate-400 border border-white/10 text-[10px]">
                  {selectedPlant.family}
                </span>
                <ToxicityBadge toxicity={selectedPlant.toxicity} />
              </div>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed mb-4">{selectedPlant.description}</p>

          <ToxicityBanner toxicity={selectedPlant.toxicity} />
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="font-bold mb-4 flex items-center gap-2">🌱 Guia Completo de Cultivo</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-xs text-slate-500 mb-1">☀️ Iluminação</p>
              <p className="text-sm font-semibold">{lightLabels[selectedPlant.care.light]}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-xs text-slate-500 mb-1">💧 Frequência de Rega</p>
              <p className="text-sm font-semibold">A cada {selectedPlant.care.waterFrequency} dias</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-xs text-slate-500 mb-1">💨 Umidade Ideal</p>
              <p className="text-sm font-semibold">{humidityLabels[selectedPlant.care.humidity]}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-xs text-slate-500 mb-1">🌡️ Temperatura</p>
              <p className="text-sm font-semibold">{selectedPlant.care.temperature.min}°C - {selectedPlant.care.temperature.max}°C</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3 col-span-2">
              <p className="text-xs text-slate-500 mb-1">🪴 Solo Ideal</p>
              <p className="text-sm font-semibold">{selectedPlant.care.soil}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-xs text-slate-500 mb-1">🧪 Adubação</p>
              <p className="text-sm font-semibold">
                {selectedPlant.care.fertilizeFrequency > 0 ? `A cada ${selectedPlant.care.fertilizeFrequency} dias` : 'N/A'}
              </p>
            </div>
            <div className="bg-white/5 rounded-xl p-3">
              <p className="text-xs text-slate-500 mb-1">✂️ Poda</p>
              <p className="text-sm font-semibold">
                {selectedPlant.care.pruningFrequency > 0 ? `A cada ${selectedPlant.care.pruningFrequency} dias` : 'N/A'}
              </p>
            </div>
          </div>

          {selectedPlant.care.tips.length > 0 && (
            <div className="mt-4">
              <h5 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">Dicas de Cultivo</h5>
              <ul className="space-y-2">
                {selectedPlant.care.tips.map((tip, i) => (
                  <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {selectedPlant.commonDiseases.length > 0 && (
          <div className="glass rounded-2xl p-5">
            <h3 className="font-bold mb-3 flex items-center gap-2">🦠 Doenças Comuns</h3>
            <div className="flex flex-wrap gap-2">
              {selectedPlant.commonDiseases.map((d, i) => (
                <span key={i} className="badge-warning text-xs">{d}</span>
              ))}
            </div>
          </div>
        )}

        <div className="glass rounded-2xl p-5">
          <h3 className="font-bold mb-3 flex items-center gap-2">🏷️ Tags</h3>
          <div className="flex flex-wrap gap-2">
            {selectedPlant.tags.map((tag, i) => (
              <span key={i} className="badge bg-white/5 text-slate-400 border border-white/10 text-xs">
                #{tag}
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-3">📍 Origem: {selectedPlant.origin}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container space-y-6">
      <h2 className="section-title flex items-center gap-2">
        <span>📚</span> Enciclopédia de Plantas
      </h2>

      {/* Search */}
      <div className="relative">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input
          type="text"
          placeholder="Buscar por nome, espécie ou tag..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="input-field pl-11"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
            selectedCategory === 'all' ? 'plant-gradient text-white' : 'glass hover:bg-white/10'
          }`}
        >
          Todas ({plantDatabase.length})
        </button>
        {categories.map(cat => {
          const count = plantDatabase.filter(p => p.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat ? 'plant-gradient text-white' : 'glass hover:bg-white/10'
              }`}
            >
              {categoryIcons[cat]} {categoryLabels[cat]} ({count})
            </button>
          );
        })}
      </div>

      {/* Plant List */}
      <div className="space-y-3">
        {filteredPlants.length === 0 ? (
          <div className="glass rounded-2xl p-8 text-center">
            <span className="text-4xl mb-3 block">🔍</span>
            <h3 className="font-bold mb-2">Nenhuma planta encontrada</h3>
            <p className="text-sm text-slate-400">Tente buscar por outro nome ou categoria.</p>
          </div>
        ) : (
          filteredPlants.map(plant => (
            <button
              key={plant.id}
              onClick={() => setSelectedPlant(plant)}
              className="w-full glass rounded-2xl p-4 flex items-center gap-4 card-hover text-left"
            >
              <span className="text-3xl">{plant.image}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold truncate">{plant.name}</h4>
                  <ToxicityBadge toxicity={plant.toxicity} compact />
                </div>
                <p className="text-xs text-slate-400 italic truncate">{plant.scientificName}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-slate-500">
                    {categoryIcons[plant.category]} {categoryLabels[plant.category]}
                  </span>
                  <span className="text-[10px] text-slate-500">•</span>
                  <span className="text-[10px] text-slate-500">💧 {plant.care.waterFrequency}d</span>
                  <span className="text-[10px] text-slate-500">•</span>
                  <span className="text-[10px] text-slate-500">☀️ {lightLabels[plant.care.light]}</span>
                </div>
              </div>
              <svg className="text-slate-600 shrink-0" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          ))
        )}
      </div>

      <p className="text-center text-xs text-slate-600 pb-4">
        {filteredPlants.length} de {plantDatabase.length} plantas
      </p>
    </div>
  );
};

export default DatabasePage;
