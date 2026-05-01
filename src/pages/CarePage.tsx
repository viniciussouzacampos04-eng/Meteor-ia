import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { CareReminder } from '../types';
import { generateId } from '../utils/offlineStorage';
import { plantDatabase } from '../data/plantDatabase';

const reminderTypeLabels = { water: 'Regar', fertilize: 'Adubar', prune: 'Podar', repot: 'Transplantar', rotate: 'Girar vaso' };
const reminderTypeIcons = { water: '💧', fertilize: '🧪', prune: '✂️', repot: '🪴', rotate: '🔄' };

const CarePage: React.FC = () => {
  const { reminders, addReminder, markReminderDone, deleteReminder, dueReminders, identifiedPlants } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [selectedPlant, setSelectedPlant] = useState('');
  const [reminderType, setReminderType] = useState<CareReminder['type']>('water');
  const [frequency, setFrequency] = useState(7);
  const [tab, setTab] = useState<'reminders' | 'guide'>('reminders');
  const [selectedGuide, setSelectedGuide] = useState<string | null>(null);

  const handleAddReminder = () => {
    if (!selectedPlant) return;
    const now = new Date();
    const nextDue = new Date(now.getTime() + frequency * 86400000);

    const reminder: CareReminder = {
      id: generateId(),
      plantId: selectedPlant,
      plantName: selectedPlant,
      type: reminderType,
      frequency,
      lastDone: now.toISOString(),
      nextDue: nextDue.toISOString(),
      enabled: true,
    };
    addReminder(reminder);
    setShowAdd(false);
    setSelectedPlant('');
  };

  const formatDate = (iso: string) => {
    const date = new Date(iso);
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    const days = Math.ceil(diff / 86400000);
    if (days < 0) return `${Math.abs(days)} dia${Math.abs(days) > 1 ? 's' : ''} atrasado`;
    if (days === 0) return 'Hoje';
    if (days === 1) return 'Amanhã';
    return `Em ${days} dias`;
  };

  const guidePlant = selectedGuide ? plantDatabase.find(p => p.id === selectedGuide) : null;
  const lightLabels = { low: 'Pouca luz / Sombra', medium: 'Luz indireta', bright: 'Luz forte indireta', direct: 'Sol direto' };
  const humidityLabels = { low: 'Baixa', medium: 'Média', high: 'Alta' };

  return (
    <div className="page-container space-y-6">
      <h2 className="section-title flex items-center gap-2">
        <span>💧</span> Cuidados com Plantas
      </h2>

      {/* Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setTab('reminders')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            tab === 'reminders' ? 'plant-gradient text-white' : 'glass hover:bg-white/10'
          }`}
        >
          🔔 Lembretes
        </button>
        <button
          onClick={() => setTab('guide')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            tab === 'guide' ? 'plant-gradient text-white' : 'glass hover:bg-white/10'
          }`}
        >
          📖 Guia de Cultivo
        </button>
      </div>

      {tab === 'reminders' && (
        <div className="space-y-4 animate-fade-in">
          {/* Due reminders */}
          {dueReminders.length > 0 && (
            <div className="glass rounded-2xl p-4 border-yellow-500/20">
              <h3 className="font-bold text-sm text-yellow-400 mb-3">Cuidados Pendentes</h3>
              <div className="space-y-2">
                {dueReminders.map(r => (
                  <div key={r.id} className="flex items-center gap-3 p-3 rounded-xl bg-yellow-500/5">
                    <span className="text-xl">{reminderTypeIcons[r.type]}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{r.plantName}</p>
                      <p className="text-xs text-yellow-400">{reminderTypeLabels[r.type]} - {formatDate(r.nextDue)}</p>
                    </div>
                    <button
                      onClick={() => markReminderDone(r.id)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-bold hover:bg-emerald-500/30 transition-colors"
                    >
                      Feito
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add reminder button */}
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="w-full glass rounded-2xl p-4 text-center card-hover"
          >
            <span className="text-emerald-400 font-bold text-sm">
              {showAdd ? '✕ Cancelar' : '+ Novo Lembrete'}
            </span>
          </button>

          {/* Add form */}
          {showAdd && (
            <div className="glass rounded-2xl p-4 space-y-4 animate-slide-up">
              <div>
                <label className="text-sm font-medium text-slate-300 mb-1 block">Nome da Planta</label>
                <input
                  type="text"
                  value={selectedPlant}
                  onChange={(e) => setSelectedPlant(e.target.value)}
                  placeholder="Ex: Minha Samambaia"
                  className="input-field"
                  list="plant-names"
                />
                <datalist id="plant-names">
                  {identifiedPlants.map(p => (
                    <option key={p.id} value={p.plant.name} />
                  ))}
                  {plantDatabase.map(p => (
                    <option key={p.id} value={p.name} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 mb-1 block">Tipo de Cuidado</label>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(reminderTypeLabels) as CareReminder['type'][]).map(type => (
                    <button
                      key={type}
                      onClick={() => {
                        setReminderType(type);
                        const defaults: Record<string, number> = { water: 7, fertilize: 30, prune: 90, repot: 180, rotate: 7 };
                        setFrequency(defaults[type]);
                      }}
                      className={`py-2 rounded-xl text-xs font-semibold transition-all ${
                        reminderType === type ? 'plant-gradient text-white' : 'bg-white/5 border border-white/10'
                      }`}
                    >
                      {reminderTypeIcons[type]} {reminderTypeLabels[type]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 mb-1 block">Frequência (dias)</label>
                <input
                  type="number"
                  value={frequency}
                  onChange={(e) => setFrequency(Number(e.target.value))}
                  min={1}
                  max={365}
                  className="input-field"
                />
              </div>

              <button onClick={handleAddReminder} disabled={!selectedPlant} className="btn-primary w-full disabled:opacity-50">
                Criar Lembrete
              </button>
            </div>
          )}

          {/* All reminders */}
          <div className="space-y-2">
            {reminders.filter(r => !dueReminders.find(d => d.id === r.id)).map(r => (
              <div key={r.id} className="glass rounded-2xl p-4 flex items-center gap-3">
                <span className="text-xl">{reminderTypeIcons[r.type]}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{r.plantName}</p>
                  <p className="text-xs text-slate-400">
                    {reminderTypeLabels[r.type]} - Próximo: {formatDate(r.nextDue)}
                  </p>
                </div>
                <button
                  onClick={() => deleteReminder(r.id)}
                  className="p-1.5 hover:bg-red-500/10 rounded-lg transition-colors text-slate-500 hover:text-red-400"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                </button>
              </div>
            ))}

            {reminders.length === 0 && !showAdd && (
              <div className="glass rounded-2xl p-8 text-center">
                <span className="text-4xl mb-3 block">🌱</span>
                <h3 className="font-bold mb-2">Nenhum lembrete ainda</h3>
                <p className="text-sm text-slate-400">Crie lembretes para nunca esquecer de cuidar das suas plantas!</p>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'guide' && (
        <div className="space-y-4 animate-fade-in">
          {!guidePlant ? (
            <>
              <p className="text-sm text-slate-400">Selecione uma planta para ver o guia completo de cultivo.</p>
              <div className="grid grid-cols-2 gap-3">
                {plantDatabase.map(plant => (
                  <button
                    key={plant.id}
                    onClick={() => setSelectedGuide(plant.id)}
                    className="glass rounded-2xl p-4 text-left card-hover"
                  >
                    <span className="text-2xl mb-2 block">{plant.image}</span>
                    <p className="text-sm font-bold truncate">{plant.name}</p>
                    <p className="text-[10px] text-slate-500 italic truncate">{plant.scientificName}</p>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-4 animate-slide-up">
              <button
                onClick={() => setSelectedGuide(null)}
                className="text-emerald-400 text-sm font-semibold hover:underline flex items-center gap-1"
              >
                ← Voltar
              </button>

              <div className="glass rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{guidePlant.image}</span>
                  <div>
                    <h3 className="text-xl font-extrabold">{guidePlant.name}</h3>
                    <p className="text-sm text-slate-400 italic">{guidePlant.scientificName}</p>
                    <p className="text-xs text-slate-500">{guidePlant.family} • {guidePlant.origin}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{guidePlant.description}</p>
              </div>

              <div className="glass rounded-2xl p-5">
                <h4 className="font-bold mb-4 flex items-center gap-2">📋 Guia Completo de Cultivo</h4>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 rounded-xl p-3">
                      <p className="text-xs text-slate-500 mb-1">☀️ Iluminação</p>
                      <p className="text-sm font-semibold">{lightLabels[guidePlant.care.light]}</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3">
                      <p className="text-xs text-slate-500 mb-1">💧 Rega</p>
                      <p className="text-sm font-semibold">A cada {guidePlant.care.waterFrequency} dias</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3">
                      <p className="text-xs text-slate-500 mb-1">💨 Umidade</p>
                      <p className="text-sm font-semibold">{humidityLabels[guidePlant.care.humidity]}</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3">
                      <p className="text-xs text-slate-500 mb-1">🌡️ Temperatura</p>
                      <p className="text-sm font-semibold">{guidePlant.care.temperature.min}°C - {guidePlant.care.temperature.max}°C</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 col-span-2">
                      <p className="text-xs text-slate-500 mb-1">🪴 Solo Ideal</p>
                      <p className="text-sm font-semibold">{guidePlant.care.soil}</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3">
                      <p className="text-xs text-slate-500 mb-1">🧪 Adubação</p>
                      <p className="text-sm font-semibold">
                        {guidePlant.care.fertilizeFrequency > 0 ? `A cada ${guidePlant.care.fertilizeFrequency} dias` : 'Não necessário'}
                      </p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3">
                      <p className="text-xs text-slate-500 mb-1">✂️ Poda</p>
                      <p className="text-sm font-semibold">
                        {guidePlant.care.pruningFrequency > 0 ? `A cada ${guidePlant.care.pruningFrequency} dias` : 'Não necessário'}
                      </p>
                    </div>
                  </div>

                  {guidePlant.care.tips.length > 0 && (
                    <div>
                      <h5 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">Dicas Práticas</h5>
                      <ul className="space-y-2">
                        {guidePlant.care.tips.map((tip, i) => (
                          <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                            <span className="text-emerald-400 mt-0.5">•</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {guidePlant.commonDiseases.length > 0 && (
                    <div>
                      <h5 className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-2">Doenças Comuns</h5>
                      <div className="flex flex-wrap gap-2">
                        {guidePlant.commonDiseases.map((d, i) => (
                          <span key={i} className="badge-warning text-[11px]">{d}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CarePage;
