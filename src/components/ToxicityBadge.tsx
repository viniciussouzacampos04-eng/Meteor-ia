import React from 'react';
import { ToxicityInfo } from '../types';

interface ToxicityBadgeProps {
  toxicity: ToxicityInfo;
  compact?: boolean;
}

const ToxicityBadge: React.FC<ToxicityBadgeProps> = ({ toxicity, compact = false }) => {
  if (!toxicity.toxic) {
    return (
      <span className="badge-safe">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        {!compact && 'Segura'}
      </span>
    );
  }

  const badgeClass = toxicity.severity === 'severe' ? 'badge-danger' :
                     toxicity.severity === 'moderate' ? 'badge-warning' :
                     'badge-warning';

  const label = toxicity.severity === 'severe' ? 'Muito Tóxica' :
                toxicity.severity === 'moderate' ? 'Tóxica' : 'Lev. Tóxica';

  return (
    <span className={badgeClass}>
      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
      {!compact && label}
    </span>
  );
};

export const ToxicityBanner: React.FC<{ toxicity: ToxicityInfo }> = ({ toxicity }) => {
  if (!toxicity.toxic) return null;

  const bannerClass = toxicity.severity === 'severe' ? 'toxicity-banner-severe' :
                      toxicity.severity === 'moderate' ? 'toxicity-banner-moderate' :
                      'toxicity-banner-mild';

  return (
    <div className={bannerClass}>
      <div className="flex items-start gap-3">
        <span className="text-2xl mt-0.5">
          {toxicity.severity === 'severe' ? '☠️' : '⚠️'}
        </span>
        <div>
          <h4 className="font-bold text-sm mb-1">
            {toxicity.severity === 'severe' ? 'ALERTA: Planta Altamente Tóxica' :
             toxicity.severity === 'moderate' ? 'Atenção: Planta Tóxica' :
             'Aviso: Toxicidade Leve'}
          </h4>
          <p className="text-sm opacity-80">{toxicity.details}</p>
          <div className="flex gap-3 mt-2">
            {toxicity.toxicToHumans && (
              <span className="text-xs flex items-center gap-1 opacity-70">
                👤 Tóxica para humanos
              </span>
            )}
            {toxicity.toxicToPets && (
              <span className="text-xs flex items-center gap-1 opacity-70">
                🐾 Tóxica para pets
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToxicityBadge;
