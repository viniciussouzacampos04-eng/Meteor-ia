
import React from 'react';

export const SuccessPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030712] p-4 text-center">
      <div className="glass p-12 rounded-[40px] max-w-lg border-indigo-500/30">
        <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h1 className="text-4xl font-extrabold mb-4 font-display">Assinatura Confirmada!</h1>
        <p className="text-slate-400 text-lg mb-8">
          Bem-vindo ao METEOR Pro. Sua conta foi atualizada e você já pode gerar documentos ilimitados.
        </p>
        <button 
          onClick={() => window.location.href = '/'}
          className="w-full py-4 rounded-2xl meteor-gradient text-white font-bold text-lg hover:scale-105 transition-transform"
        >
          Ir para o Painel
        </button>
      </div>
    </div>
  );
};

export const CancelPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030712] p-4 text-center">
      <div className="glass p-12 rounded-[40px] max-w-lg border-red-500/30">
        <div className="w-20 h-20 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto mb-8">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </div>
        <h1 className="text-4xl font-extrabold mb-4 font-display">Pagamento Cancelado</h1>
        <p className="text-slate-400 text-lg mb-8">
          Não se preocupe, nenhuma cobrança foi realizada. Se tiver dúvidas sobre os planos, entre em contato com nosso suporte.
        </p>
        <button 
          onClick={() => window.location.href = '/'}
          className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 transition-colors"
        >
          Voltar para o Site
        </button>
      </div>
    </div>
  );
};
