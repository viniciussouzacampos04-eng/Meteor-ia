
import React, { useState } from 'react';
import { DocumentType } from '../types';
import { generateProfessionalDocument } from '../services/geminiService';

interface GeneratorModalProps {
  type: DocumentType | null;
  onClose: () => void;
}

const GeneratorModal: React.FC<GeneratorModalProps> = ({ type, onClose }) => {
  const [step, setStep] = useState<'input' | 'generating' | 'result'>('input');
  const [context, setContext] = useState('');
  const [result, setResult] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!type) return null;

  const handleGenerate = async () => {
    if (!context.trim()) return;
    setStep('generating');
    setError(null);
    try {
      const doc = await generateProfessionalDocument(type, context);
      setResult(doc);
      setStep('result');
    } catch (err) {
      setError("Falha ao gerar o documento. Verifique sua conexão.");
      setStep('input');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([result], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${type.toLowerCase()}-meteor.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-4xl glass rounded-[40px] overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-8 border-b border-white/10 flex justify-between items-center bg-slate-900/40">
          <h2 className="text-2xl font-bold font-display">
            Gerador de {type === 'Curriculum' ? 'Currículo' : type}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          {step === 'input' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Descreva os detalhes do documento</label>
                <textarea 
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="Ex: Contrato de prestação de serviços de design, valor 5000 reais, prazo 30 dias, cliente Empresa X..."
                  className="w-full h-48 bg-white/5 border border-white/10 rounded-2xl p-6 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-lg resize-none"
                />
              </div>
              
              {error && <p className="text-red-400 text-sm">{error}</p>}
              
              <button 
                onClick={handleGenerate}
                disabled={!context.trim()}
                className="w-full py-5 rounded-2xl meteor-gradient font-bold text-xl disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01] transition-transform"
              >
                Gerar com IA METEOR
              </button>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-center">
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Privacidade</p>
                  <p className="text-sm font-medium">Dados Criptografados</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-center">
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Velocidade</p>
                  <p className="text-sm font-medium">~5 Segundos</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-center">
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Formato</p>
                  <p className="text-sm font-medium">Pronto p/ Exportar</p>
                </div>
              </div>
            </div>
          )}

          {step === 'generating' && (
            <div className="h-full flex flex-col items-center justify-center space-y-8 animate-pulse">
              <div className="w-20 h-20 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin" />
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">Redigindo seu documento...</h3>
                <p className="text-slate-400 italic">"A inteligência é a economia do tempo."</p>
              </div>
            </div>
          )}

          {step === 'result' && (
            <div className="space-y-6 animate-fade-in pb-10">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 font-mono text-sm leading-relaxed whitespace-pre-wrap select-all">
                {result}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 print:hidden">
                <button 
                  onClick={handleDownload}
                  className="flex-1 py-4 rounded-xl bg-indigo-600 font-bold hover:bg-indigo-500 transition-colors flex items-center justify-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                  Baixar Documento
                </button>
                <button 
                  onClick={handlePrint}
                  className="flex-1 py-4 rounded-xl bg-white text-black font-bold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14" rx="1"/><path d="M6 9V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v5"/></svg>
                  Imprimir PDF
                </button>
                <button 
                  onClick={() => setStep('input')}
                  className="px-6 py-4 rounded-xl border border-white/10 font-bold hover:bg-white/5 transition-colors"
                >
                  Editar Dados
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GeneratorModal;
