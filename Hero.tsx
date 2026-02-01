
import React from 'react';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider">Nova Inteligência 2026</span>
        </div>
        
        <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
          Crie documentos profissionais <br />
          <span className="text-gradient italic">em segundos</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
          Currículos, contratos, propostas e cartas prontos com poucos cliques. 
          A arquitetura inteligente para quem não tem tempo a perder.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onStart}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl meteor-gradient text-white font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_40px_rgba(99,102,241,0.3)]"
          >
            Criar documento agora
          </button>
          <button className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 text-white font-bold text-lg border border-white/10 hover:bg-white/10 transition-colors">
            Ver exemplos
          </button>
        </div>

        <div className="mt-20 flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-30 grayscale contrast-125">
          <span className="text-2xl font-bold">FORBES</span>
          <span className="text-2xl font-bold">TECHCRUNCH</span>
          <span className="text-2xl font-bold">WIRED</span>
          <span className="text-2xl font-bold">THE VERGE</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
