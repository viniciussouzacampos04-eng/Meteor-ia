
import React, { useState } from 'react';
import { STRIPE_PAYMENT_LINK } from '../constants';

const Pricing: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleStripeCheckout = () => {
    if (isLoading) return;

    // Rastreamento de Evento (Google Analytics Ready)
    if (typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', 'begin_checkout', {
        currency: 'BRL',
        value: 49.00,
        items: [{ item_id: 'pro_plan', item_name: 'METEOR Professional' }]
      });
    }

    setIsLoading(true);

    // Abrir o Payment Link em nova aba
    window.open(STRIPE_PAYMENT_LINK, '_blank', 'noopener,noreferrer');

    // Resetar após 3 segundos
    setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  };

  const plans = [
    {
      name: "Lite",
      price: "R$ 0",
      description: "Para uso eventual e rápido.",
      features: [
        "3 documentos por mês",
        "IA modelo padrão",
        "Formatos básicos",
        "Suporte via e-mail"
      ],
      cta: "Começar Grátis",
      popular: false,
      onClick: () => {
        const docSection = document.getElementById('documents');
        docSection?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      name: "Professional",
      price: "R$ 49",
      description: "Otimizado para freelancers e negócios.",
      features: [
        "Documentos ilimitados",
        "IA Premium (Gemini 3 Pro)",
        "Histórico salvo na nuvem",
        "Exportação avançada PDF/Docx",
        "Suporte prioritário 24/7"
      ],
      cta: isLoading ? "Redirecionando..." : "Assinar Agora",
      popular: true,
      onClick: handleStripeCheckout,
      disabled: isLoading
    }
  ];

  return (
    <section id="pricing" className="py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Planos Transparentes</h2>
          <p className="text-slate-400">Sem taxas escondidas. Cancele quando quiser.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative glass p-10 rounded-[40px] border flex flex-col transition-all duration-500 ${plan.popular ? 'border-indigo-500/50 ring-2 ring-indigo-500/10' : 'border-white/5'}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 px-4 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase text-white shadow-lg shadow-indigo-500/20">
                  Mais Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2 font-display">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  <span className="text-slate-400 text-sm">/mês</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-slate-300 text-sm">
                    <div className="w-5 h-5 rounded-full bg-indigo-500/10 flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button 
                onClick={plan.onClick}
                disabled={(plan as any).disabled}
                aria-label={plan.cta}
                className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-sm flex items-center justify-center gap-2
                  ${plan.popular 
                    ? 'bg-[#111] text-white hover:bg-black hover:scale-[1.02] border border-white/10 active:scale-95' 
                    : 'bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20'
                  }
                  ${(plan as any).disabled ? 'opacity-70 cursor-not-allowed grayscale' : ''}
                `}
              >
                {isLoading && plan.popular && (
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                )}
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
