
import React from 'react';
import { DocumentType } from '../types';

interface DocumentCardProps {
  type: DocumentType;
  title: string;
  description: string;
  icon: React.ReactNode;
  onGenerate: (type: DocumentType) => void;
}

const DocumentCard: React.FC<DocumentCardProps> = ({ type, title, description, icon, onGenerate }) => {
  return (
    <div className="group glass p-8 rounded-3xl hover:border-indigo-500/50 transition-all duration-300 flex flex-col items-start gap-4">
      <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          {description}
        </p>
      </div>
      <button 
        onClick={() => onGenerate(type)}
        className="mt-auto w-full py-3 rounded-xl bg-white/5 border border-white/10 font-semibold hover:bg-white text-black transition-all group-hover:bg-white"
      >
        Gerar {title}
      </button>
    </div>
  );
};

const DocumentGrid: React.FC<{ onGenerate: (type: DocumentType) => void }> = ({ onGenerate }) => {
  const documents = [
    {
      type: 'Curriculum' as DocumentType,
      title: 'Currículo',
      description: 'Otimizado para ATS e design moderno que se destaca entre os recrutadores.',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
    },
    {
      type: 'Contract' as DocumentType,
      title: 'Contrato',
      description: 'Segurança jurídica para seus acordos. Cláusulas claras e editáveis.',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
    },
    {
      type: 'Proposal' as DocumentType,
      title: 'Proposta',
      description: 'Venda mais com propostas comerciais que convertem leads em clientes.',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/><path d="m9.01 16.03 2.99 2.97 5.99-5.94"/></svg>
    },
    {
      type: 'Letter' as DocumentType,
      title: 'Carta',
      description: 'Cartas formais, de apresentação ou demissão com tom preciso.',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
    },
    {
      type: 'Declaration' as DocumentType,
      title: 'Declaração',
      description: 'Modelos rápidos para residência, trabalho ou fins acadêmicos.',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22v-7l-2-2"/><path d="M17 8v.01"/><path d="M16 11h.01"/><path d="M15 14h.01"/><path d="M12 7V2"/><path d="M9 11h.01"/><path d="M8 14h.01"/><path d="M7 17h.01"/></svg>
    },
    {
      type: 'Contract' as DocumentType, // Generic other
      title: 'Personalizado',
      description: 'Dê as instruções e a IA cria qualquer documento corporativo sob demanda.',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4"/><path d="m16.2 7.8 2.9-2.9"/><path d="M18 12h4"/><path d="m16.2 16.2 2.9 2.9"/><path d="M12 18v4"/><path d="m4.9 19.1 2.9-2.9"/><path d="M2 12h4"/><path d="m4.9 4.9 2.9 2.9"/></svg>
    },
  ];

  return (
    <section id="documents" className="py-24 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Escolha seu documento</h2>
          <p className="text-slate-400">Modelos validados por profissionais do mercado internacional.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {documents.map((doc, i) => (
            <DocumentCard key={i} {...doc} onGenerate={onGenerate} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DocumentGrid;
