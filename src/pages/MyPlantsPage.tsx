import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { IdentifiedPlant, PlantCollection, HealthStatus } from '../types';
import ToxicityBadge from '../components/ToxicityBadge';
import { generateId } from '../utils/offlineStorage';

const healthLabels: Record<HealthStatus, string> = {
  excellent: 'Excelente',
  good: 'Bom',
  fair: 'Regular',
  poor: 'Ruim',
  critical: 'Crítico',
};

const healthColors: Record<HealthStatus, string> = {
  excellent: 'text-emerald-400',
  good: 'text-green-400',
  fair: 'text-yellow-400',
  poor: 'text-orange-400',
  critical: 'text-red-400',
};

const healthDots: Record<HealthStatus, string> = {
  excellent: 'bg-emerald-400',
  good: 'bg-green-400',
  fair: 'bg-yellow-400',
  poor: 'bg-orange-400',
  critical: 'bg-red-400',
};

const MyPlantsPage: React.FC = () => {
  const {
    identifiedPlants, editIdentifiedPlant, deleteIdentifiedPlant,
    collections, addCollection, deleteCollection, setCurrentPage
  } = useApp();
  const [tab, setTab] = useState<'plants' | 'collections'>('plants');
  const [selectedPlant, setSelectedPlant] = useState<IdentifiedPlant | null>(null);
  const [showNewCollection, setShowNewCollection] = useState(false);
  const [newCollName, setNewCollName] = useState('');
  const [newCollDesc, setNewCollDesc] = useState('');
  const [editingHealth, setEditingHealth] = useState(false);
  const [healthNote, setHealthNote] = useState('');

  const handleUpdateHealth = (status: HealthStatus) => {
    if (!selectedPlant) return;
    const updated: IdentifiedPlant = {
      ...selectedPlant,
      healthStatus: status,
      healthHistory: [
        ...selectedPlant.healthHistory,
        { date: new Date().toISOString(), status, notes: healthNote }
      ],
    };
    editIdentifiedPlant(updated);
    setSelectedPlant(updated);
    setEditingHealth(false);
    setHealthNote('');
  };

  const handleCreateCollection = () => {
    if (!newCollName.trim()) return;
    const colors = ['emerald', 'blue', 'purple', 'pink', 'amber', 'cyan'];
    const icons = ['🌿', '🌸', '🌵', '🍄', '🌻', '🪴'];
    const collection: PlantCollection = {
      id: generateId(),
      name: newCollName,
      description: newCollDesc,
      plantIds: [],
      createdAt: new Date().toISOString(),
      color: colors[Math.floor(Math.random() * colors.length)],
      icon: icons[Math.floor(Math.random() * icons.length)],
    };
    addCollection(collection);
    setShowNewCollection(false);
    setNewCollName('');
    setNewCollDesc('');
  };

  const formatDate = (iso: string) => new Date(iso).toLocaleDateString('pt-BR');

  return (
    <div className="page-container space-y-6">
      <h2 className="section-title flex items-center gap-2">
        <span>🌿</span> Minhas Plantas
      </h2>

      {/* Tabs */}
      <div className="flex gap-2">
        <button onClick={() => { setTab('plants'); setSelectedPlant(null); }}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${tab === 'plants' ? 'plant-gradient text-white' : 'glass hover:bg-white/10'}`}>
          🪴 Plantas ({identifiedPlants.length})
        </button>
        <button onClick={() => { setTab('collections'); setSelectedPlant(null); }}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${tab === 'collections' ? 'plant-gradient text-white' : 'glass hover:bg-white/10'}`}>
          📁 Coleções ({collections.length})
        </button>
      </div>

      {tab === 'plants' && !selectedPlant && (
        <div className="space-y-3 animate-fade-in">
          {identifiedPlants.length === 0 ? (
            <div className="glass rounded-2xl p-8 text-center">
              <span className="text-5xl mb-4 block">🌱</span>
              <h3 className="text-lg font-bold mb-2">Nenhuma planta identificada</h3>
              <p className="text-sm text-slate-400 mb-4">Comece identificando sua primeira planta!</p>
              <button onClick={() => setCurrentPage('identify')} className="btn-primary">
                Identificar Planta
              </button>
            </div>
          ) : (
            identifiedPlants.map(plant => (
              <button
                key={plant.id}
                onClick={() => setSelectedPlant(plant)}
                className="w-full glass rounded-2xl p-4 flex items-center gap-4 card-hover text-left"
              >
                <span className="text-3xl">{plant.plant.image}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold truncate">{plant.plant.name}</h4>
                    <ToxicityBadge toxicity={plant.plant.toxicity} compact />
                  </div>
                  <p className="text-xs text-slate-400 italic truncate">{plant.plant.scientificName}</p>
                  <p className="text-xs text-slate-500 mt-1">Identificada em {formatDate(plant.identifiedAt)}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className={`flex items-center gap-1.5 ${healthColors[plant.healthStatus]}`}>
                    <span className={`w-2 h-2 rounded-full ${healthDots[plant.healthStatus]}`} />
                    <span className="text-xs font-semibold">{healthLabels[plant.healthStatus]}</span>
                  </div>
                  <span className="text-[10px] text-slate-500">{plant.confidence}%</span>
                </div>
              </button>
            ))
          )}
        </div>
      )}

      {tab === 'plants' && selectedPlant && (
        <div className="space-y-4 animate-slide-up">
          <button
            onClick={() => setSelectedPlant(null)}
            className="text-emerald-400 text-sm font-semibold hover:underline flex items-center gap-1"
          >
            ← Voltar
          </button>

          {/* Plant detail card */}
          <div className="glass rounded-2xl p-5">
            <div className="flex items-start gap-3 mb-3">
              <span className="text-4xl">{selectedPlant.plant.image}</span>
              <div className="flex-1">
                <h3 className="text-xl font-extrabold">{selectedPlant.plant.name}</h3>
                <p className="text-sm text-slate-400 italic">{selectedPlant.plant.scientificName}</p>
                <p className="text-xs text-slate-500 mt-1">
                  Identificada em {formatDate(selectedPlant.identifiedAt)} • {selectedPlant.confidence}% confiança
                </p>
              </div>
              <ToxicityBadge toxicity={selectedPlant.plant.toxicity} />
            </div>

            {selectedPlant.imageUrl && (
              <img src={selectedPlant.imageUrl} alt={selectedPlant.plant.name} className="w-full h-40 object-cover rounded-xl mb-3" />
            )}
          </div>

          {/* Health Status */}
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold flex items-center gap-2">❤️ Status de Saúde</h4>
              <button
                onClick={() => setEditingHealth(!editingHealth)}
                className="text-emerald-400 text-xs font-semibold hover:underline"
              >
                {editingHealth ? 'Cancelar' : 'Atualizar'}
              </button>
            </div>

            <div className={`flex items-center gap-2 mb-3 ${healthColors[selectedPlant.healthStatus]}`}>
              <span className={`w-3 h-3 rounded-full ${healthDots[selectedPlant.healthStatus]}`} />
              <span className="font-bold">{healthLabels[selectedPlant.healthStatus]}</span>
            </div>

            {editingHealth && (
              <div className="space-y-3 mt-3 animate-fade-in">
                <div className="grid grid-cols-5 gap-2">
                  {(Object.keys(healthLabels) as HealthStatus[]).map(status => (
                    <button
                      key={status}
                      onClick={() => handleUpdateHealth(status)}
                      className={`py-2 rounded-lg text-[10px] font-bold transition-all border ${
                        selectedPlant.healthStatus === status
                          ? 'border-emerald-500 bg-emerald-500/10'
                          : 'border-white/10 hover:bg-white/5'
                      }`}
                    >
                      <span className={`block w-2 h-2 rounded-full mx-auto mb-1 ${healthDots[status]}`} />
                      {healthLabels[status]}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Observações (opcional)"
                  value={healthNote}
                  onChange={e => setHealthNote(e.target.value)}
                  className="input-field text-sm"
                />
              </div>
            )}

            {/* Health History */}
            {selectedPlant.healthHistory.length > 0 && (
              <div className="mt-4">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Histórico</h5>
                <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-hide">
                  {[...selectedPlant.healthHistory].reverse().map((record, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${healthDots[record.status]}`} />
                      <span className="text-slate-400 text-xs w-20 shrink-0">{formatDate(record.date)}</span>
                      <span className={`font-medium ${healthColors[record.status]}`}>{healthLabels[record.status]}</span>
                      {record.notes && <span className="text-slate-500 text-xs truncate">— {record.notes}</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Delete button */}
          <button
            onClick={() => { deleteIdentifiedPlant(selectedPlant.id); setSelectedPlant(null); }}
            className="w-full py-3 rounded-xl border border-red-500/20 text-red-400 text-sm font-semibold hover:bg-red-500/10 transition-colors"
          >
            Remover Planta
          </button>
        </div>
      )}

      {tab === 'collections' && (
        <div className="space-y-4 animate-fade-in">
          <button
            onClick={() => setShowNewCollection(!showNewCollection)}
            className="w-full glass rounded-2xl p-4 text-center card-hover"
          >
            <span className="text-emerald-400 font-bold text-sm">
              {showNewCollection ? '✕ Cancelar' : '+ Nova Coleção'}
            </span>
          </button>

          {showNewCollection && (
            <div className="glass rounded-2xl p-4 space-y-3 animate-slide-up">
              <input
                type="text"
                placeholder="Nome da coleção"
                value={newCollName}
                onChange={e => setNewCollName(e.target.value)}
                className="input-field"
              />
              <input
                type="text"
                placeholder="Descrição (opcional)"
                value={newCollDesc}
                onChange={e => setNewCollDesc(e.target.value)}
                className="input-field"
              />
              <button onClick={handleCreateCollection} disabled={!newCollName.trim()} className="btn-primary w-full disabled:opacity-50">
                Criar Coleção
              </button>
            </div>
          )}

          {collections.length === 0 && !showNewCollection ? (
            <div className="glass rounded-2xl p-8 text-center">
              <span className="text-5xl mb-4 block">📁</span>
              <h3 className="text-lg font-bold mb-2">Nenhuma coleção criada</h3>
              <p className="text-sm text-slate-400">Organize suas plantas em coleções personalizadas!</p>
            </div>
          ) : (
            collections.map(coll => (
              <div key={coll.id} className="glass rounded-2xl p-4 card-hover">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{coll.icon}</span>
                    <div>
                      <h4 className="font-bold">{coll.name}</h4>
                      {coll.description && <p className="text-xs text-slate-400">{coll.description}</p>}
                      <p className="text-xs text-slate-500 mt-1">
                        {coll.plantIds.length} planta{coll.plantIds.length !== 1 ? 's' : ''} • Criada em {formatDate(coll.createdAt)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteCollection(coll.id)}
                    className="p-1.5 hover:bg-red-500/10 rounded-lg transition-colors text-slate-500 hover:text-red-400"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default MyPlantsPage;
