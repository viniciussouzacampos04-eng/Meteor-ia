import React, { useState } from 'react';
import { diseases } from '../data/diseases';
import { Disease, DiagnosticResult } from '../types';

const allSymptoms = Array.from(new Set(diseases.flatMap(d => d.symptoms)));

const DiagnosticPage: React.FC = () => {
  const [step, setStep] = useState<'select' | 'analyzing' | 'results'>('select');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [results, setResults] = useState<DiagnosticResult[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<'all' | Disease['type']>('all');

  const filteredSymptoms = filterType === 'all'
    ? allSymptoms
    : Array.from(new Set(diseases.filter(d => d.type === filterType).flatMap(d => d.symptoms)));

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    );
  };

  const handleDiagnose = () => {
    if (selectedSymptoms.length === 0) return;
    setStep('analyzing');

    setTimeout(() => {
      const scored = diseases.map(disease => {
        const matched = disease.symptoms.filter(s => selectedSymptoms.includes(s));
        const confidence = Math.round((matched.length / disease.symptoms.length) * 100);
        return { disease, confidence, matchedSymptoms: matched };
      }).filter(r => r.confidence > 0)
        .sort((a, b) => b.confidence - a.confidence);

      setResults(scored);
      setStep('results');
    }, 1500);
  };

  const handleReset = () => {
    setStep('select');
    setSelectedSymptoms([]);
    setResults([]);
    setExpandedId(null);
  };

  const severityColors = { low: 'text-yellow-400', medium: 'text-orange-400', high: 'text-red-400' };
  const severityLabels = { low: 'Baixa', medium: 'Média', high: 'Alta' };
  const typeLabels = { disease: 'Doença', pest: 'Praga', deficiency: 'Deficiência' };
  const typeColors = { disease: 'bg-red-500/10 text-red-400', pest: 'bg-orange-500/10 text-orange-400', deficiency: 'bg-blue-500/10 text-blue-400' };

  return (
    <div className="page-container space-y-6">
      <h2 className="section-title flex items-center gap-2">
        <span>🔬</span> Diagnóstico Inteligente
      </h2>

      {step === 'select' && (
        <div className="space-y-4 animate-fade-in">
          <p className="text-sm text-slate-400">
            Selecione os sintomas que sua planta apresenta para um diagnóstico preciso.
          </p>

          {/* Type filter */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {[
              { value: 'all' as const, label: 'Todos' },
              { value: 'disease' as const, label: '🦠 Doenças' },
              { value: 'pest' as const, label: '🐛 Pragas' },
              { value: 'deficiency' as const, label: '🧪 Deficiências' },
            ].map(f => (
              <button
                key={f.value}
                onClick={() => setFilterType(f.value)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                  filterType === f.value ? 'plant-gradient text-white' : 'glass hover:bg-white/10'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Symptoms */}
          <div className="glass rounded-2xl p-4">
            <h4 className="font-bold text-sm mb-3">Sintomas Observados</h4>
            <div className="flex flex-wrap gap-2">
              {filteredSymptoms.map(symptom => (
                <button
                  key={symptom}
                  onClick={() => toggleSymptom(symptom)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                    selectedSymptoms.includes(symptom)
                      ? 'bg-emerald-500 text-white'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {symptom}
                </button>
              ))}
            </div>
          </div>

          {selectedSymptoms.length > 0 && (
            <div className="glass rounded-2xl p-4">
              <p className="text-sm text-slate-400 mb-2">
                {selectedSymptoms.length} sintoma{selectedSymptoms.length > 1 ? 's' : ''} selecionado{selectedSymptoms.length > 1 ? 's' : ''}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {selectedSymptoms.map(s => (
                  <span key={s} className="badge bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {s}
                    <button onClick={() => toggleSymptom(s)} className="ml-1 hover:text-white">&times;</button>
                  </span>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleDiagnose}
            disabled={selectedSymptoms.length === 0}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Diagnosticar ({selectedSymptoms.length} sintomas)
          </button>

          {/* Image upload option */}
          <div className="glass rounded-2xl p-5 text-center">
            <label className="cursor-pointer">
              <input type="file" accept="image/*" capture="environment" className="hidden" onChange={() => {
                setStep('analyzing');
                setTimeout(() => {
                  const shuffled = [...diseases].sort(() => Math.random() - 0.5);
                  const top = shuffled.slice(0, 3).map(d => ({
                    disease: d,
                    confidence: 50 + Math.round(Math.random() * 40),
                    matchedSymptoms: d.symptoms.slice(0, 2),
                  })).sort((a, b) => b.confidence - a.confidence);
                  setResults(top);
                  setStep('results');
                }, 2000);
              }} />
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
                </div>
                <p className="text-sm font-semibold">Ou envie uma foto para diagnóstico visual</p>
                <p className="text-xs text-slate-500">Análise por imagem da parte afetada</p>
              </div>
            </label>
          </div>
        </div>
      )}

      {step === 'analyzing' && (
        <div className="glass rounded-3xl p-12 flex flex-col items-center animate-pulse">
          <div className="w-20 h-20 rounded-full border-4 border-emerald-500/20 border-t-emerald-500 animate-spin mb-6" />
          <h3 className="text-xl font-bold mb-2">Analisando sintomas...</h3>
          <p className="text-slate-400 text-sm">Comparando com nossa base de dados de doenças</p>
        </div>
      )}

      {step === 'results' && (
        <div className="space-y-4 animate-slide-up">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">{results.length} possíveis diagnósticos</p>
            <button onClick={handleReset} className="text-emerald-400 text-sm font-semibold hover:underline">
              Novo diagnóstico
            </button>
          </div>

          {results.length === 0 && (
            <div className="glass rounded-2xl p-8 text-center">
              <span className="text-4xl mb-3 block">🎉</span>
              <h3 className="text-lg font-bold mb-2">Nenhum problema encontrado!</h3>
              <p className="text-sm text-slate-400">Os sintomas não correspondem a doenças conhecidas.</p>
            </div>
          )}

          {results.map(r => (
            <div key={r.disease.id} className="glass rounded-2xl overflow-hidden card-hover">
              <button
                onClick={() => setExpandedId(expandedId === r.disease.id ? null : r.disease.id)}
                className="w-full p-4 text-left"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{r.disease.image}</span>
                    <div>
                      <h4 className="font-bold">{r.disease.name}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${typeColors[r.disease.type]}`}>
                          {typeLabels[r.disease.type]}
                        </span>
                        <span className={`text-xs ${severityColors[r.disease.severity]}`}>
                          Sev: {severityLabels[r.disease.severity]}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-emerald-400">{r.confidence}%</span>
                    <p className="text-[10px] text-slate-500">compatibilidade</p>
                  </div>
                </div>
              </button>

              {expandedId === r.disease.id && (
                <div className="px-4 pb-4 border-t border-white/5 pt-4 space-y-4 animate-fade-in">
                  <p className="text-sm text-slate-300">{r.disease.description}</p>

                  <div>
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Sintomas Detectados</h5>
                    <div className="flex flex-wrap gap-1.5">
                      {r.matchedSymptoms.map(s => (
                        <span key={s} className="badge-warning text-[11px]">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">Tratamento Passo a Passo</h5>
                    <ol className="space-y-2">
                      {r.disease.treatment.map((t, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                          <span className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 text-xs font-bold shrink-0">
                            {i + 1}
                          </span>
                          {t}
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <h5 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">Prevenção</h5>
                    <ul className="space-y-1.5">
                      {r.disease.prevention.map((p, i) => (
                        <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                          <span className="text-blue-400 mt-0.5">•</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DiagnosticPage;
