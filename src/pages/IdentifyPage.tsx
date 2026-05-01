import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { plantDatabase } from '../data/plantDatabase';
import { Plant, IdentifiedPlant, PlantCategory } from '../types';
import ToxicityBadge, { ToxicityBanner } from '../components/ToxicityBadge';
import { generateId } from '../utils/offlineStorage';

type IdentifyMode = 'plant' | 'flower' | 'mushroom';

const lightLabels = { low: 'Pouca luz', medium: 'Luz indireta', bright: 'Luz forte', direct: 'Sol direto' };
const humidityLabels = { low: 'Baixa', medium: 'Média', high: 'Alta' };

const IdentifyPage: React.FC = () => {
  const { addIdentifiedPlant, setCurrentPage } = useApp();
  const [mode, setMode] = useState<IdentifyMode>('plant');
  const [step, setStep] = useState<'upload' | 'analyzing' | 'result'>('upload');
  const [result, setResult] = useState<Plant | null>(null);
  const [confidence, setConfidence] = useState(0);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const categoryFilter: Record<IdentifyMode, PlantCategory[]> = {
    plant: ['indoor', 'outdoor', 'succulent', 'herb', 'tree', 'vegetable', 'fruit', 'aquatic'],
    flower: ['flower'],
    mushroom: ['mushroom'],
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      setImagePreview(ev.target?.result as string);
      simulateIdentification();
    };
    reader.readAsDataURL(file);
  };

  const simulateIdentification = () => {
    setStep('analyzing');
    setTimeout(() => {
      const filtered = plantDatabase.filter(p => categoryFilter[mode].includes(p.category));
      const plant = filtered[Math.floor(Math.random() * filtered.length)];
      const conf = 75 + Math.random() * 20;
      setResult(plant);
      setConfidence(Math.round(conf));
      setStep('result');
    }, 2000);
  };

  const handleSaveToCollection = () => {
    if (!result) return;
    const identified: IdentifiedPlant = {
      id: generateId(),
      plant: result,
      identifiedAt: new Date().toISOString(),
      imageUrl: imagePreview || '',
      confidence,
      notes: '',
      healthStatus: 'good',
      healthHistory: [{ date: new Date().toISOString(), status: 'good', notes: 'Identificação inicial' }],
    };
    addIdentifiedPlant(identified);
    setCurrentPage('my-plants');
  };

  const handleReset = () => {
    setStep('upload');
    setResult(null);
    setImagePreview(null);
    setConfidence(0);
  };

  return (
    <div className="page-container space-y-6">
      <h2 className="section-title flex items-center gap-2">
        <span>🔍</span> Identificação
      </h2>

      {/* Mode selector */}
      <div className="flex gap-2">
        {([
          { mode: 'plant' as IdentifyMode, label: '🌿 Plantas', },
          { mode: 'flower' as IdentifyMode, label: '🌸 Flores' },
          { mode: 'mushroom' as IdentifyMode, label: '🍄 Cogumelos' },
        ]).map(m => (
          <button
            key={m.mode}
            onClick={() => { setMode(m.mode); handleReset(); }}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              mode === m.mode
                ? 'plant-gradient text-white shadow-lg shadow-emerald-500/20'
                : 'glass hover:bg-white/10'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {step === 'upload' && (
        <div className="space-y-4 animate-fade-in">
          <label className="glass rounded-3xl p-12 flex flex-col items-center justify-center cursor-pointer card-hover group">
            <input type="file" accept="image/*" capture="environment" onChange={handleImageUpload} className="hidden" />
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
            </div>
            <p className="font-bold text-lg mb-1">
              {mode === 'plant' ? 'Tire uma foto da planta' :
               mode === 'flower' ? 'Tire uma foto da flor' :
               'Tire uma foto do cogumelo'}
            </p>
            <p className="text-sm text-slate-400 text-center">
              Toque para usar a câmera ou escolher da galeria
            </p>
          </label>

          {mode === 'mushroom' && (
            <div className="toxicity-banner-severe">
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚠️</span>
                <div>
                  <h4 className="font-bold text-sm text-red-400 mb-1">Aviso de Segurança</h4>
                  <p className="text-sm text-red-300/80">
                    NUNCA consuma cogumelos silvestres sem confirmação de um especialista. 
                    A identificação por IA é uma ferramenta auxiliar, não uma garantia.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="glass rounded-2xl p-4">
            <h4 className="font-bold text-sm mb-3">Dicas para melhor identificação</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-0.5">•</span>
                Fotografe com boa iluminação natural
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-0.5">•</span>
                Inclua folhas, flores ou frutos visíveis
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-0.5">•</span>
                Evite fotos muito distantes ou borradas
              </li>
              {mode === 'mushroom' && (
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5">•</span>
                  Fotografe a parte inferior do chapéu (lamelas)
                </li>
              )}
            </ul>
          </div>
        </div>
      )}

      {step === 'analyzing' && (
        <div className="glass rounded-3xl p-12 flex flex-col items-center animate-pulse">
          <div className="w-20 h-20 rounded-full border-4 border-emerald-500/20 border-t-emerald-500 animate-spin mb-6" />
          <h3 className="text-xl font-bold mb-2">Analisando...</h3>
          <p className="text-slate-400 text-sm">
            {mode === 'plant' ? 'Identificando sua planta' :
             mode === 'flower' ? 'Identificando a flor' :
             'Analisando o cogumelo'}
          </p>
        </div>
      )}

      {step === 'result' && result && (
        <div className="space-y-4 animate-slide-up">
          {/* Image preview */}
          {imagePreview && (
            <div className="rounded-2xl overflow-hidden h-48 relative">
              <img src={imagePreview} alt="Planta" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-3 left-3 flex items-center gap-2">
                <span className="badge bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {confidence}% de confiança
                </span>
              </div>
            </div>
          )}

          {/* Plant Info Card */}
          <div className="glass rounded-2xl p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-3xl">{result.image}</span>
                  <div>
                    <h3 className="text-xl font-extrabold">{result.name}</h3>
                    <p className="text-sm text-slate-400 italic">{result.scientificName}</p>
                  </div>
                </div>
              </div>
              <ToxicityBadge toxicity={result.toxicity} />
            </div>

            <p className="text-sm text-slate-300 mb-4 leading-relaxed">{result.description}</p>

            <ToxicityBanner toxicity={result.toxicity} />
          </div>

          {/* Care Summary */}
          <div className="glass rounded-2xl p-5">
            <h4 className="font-bold mb-3 flex items-center gap-2">
              <span>🌱</span> Guia de Cultivo
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 rounded-xl p-3">
                <p className="text-xs text-slate-500 mb-1">☀️ Luz</p>
                <p className="text-sm font-semibold">{lightLabels[result.care.light]}</p>
              </div>
              <div className="bg-white/5 rounded-xl p-3">
                <p className="text-xs text-slate-500 mb-1">💧 Rega</p>
                <p className="text-sm font-semibold">A cada {result.care.waterFrequency} dias</p>
              </div>
              <div className="bg-white/5 rounded-xl p-3">
                <p className="text-xs text-slate-500 mb-1">💨 Umidade</p>
                <p className="text-sm font-semibold">{humidityLabels[result.care.humidity]}</p>
              </div>
              <div className="bg-white/5 rounded-xl p-3">
                <p className="text-xs text-slate-500 mb-1">🌡️ Temperatura</p>
                <p className="text-sm font-semibold">{result.care.temperature.min}°C - {result.care.temperature.max}°C</p>
              </div>
              <div className="bg-white/5 rounded-xl p-3 col-span-2">
                <p className="text-xs text-slate-500 mb-1">🪴 Solo</p>
                <p className="text-sm font-semibold">{result.care.soil}</p>
              </div>
            </div>

            {result.care.tips.length > 0 && (
              <div className="mt-4">
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Dicas de Cultivo</p>
                <ul className="space-y-1.5">
                  {result.care.tips.map((tip, i) => (
                    <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button onClick={handleSaveToCollection} className="btn-primary flex-1 flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
              Salvar
            </button>
            <button onClick={handleReset} className="btn-secondary flex-1">
              Nova Identificação
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IdentifyPage;
