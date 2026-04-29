import { useState } from 'react';
import type { Treatment } from '../../types/treatment';
import { formatPrice, formatDuration } from '../../lib/format-utils';

interface Props {
  treatment: Treatment;
  quantity: number;
  onUpdateQuantity: (quantity: number) => void;
}

export function TreatmentCard({ treatment, quantity, onUpdateQuantity }: Props) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { name, dauer, preis, beschreibung } = treatment.fieldData;

  const truncatedDescription = beschreibung
    ? beschreibung.split('\n').slice(0, 2).join(' ').slice(0, 120) + (beschreibung.length > 120 ? '...' : '')
    : '';

  return (
    <div className="bg-card border border-input p-4 md:p-6">
      <div className="flex gap-4 justify-between">
        {/* Left: Content */}
        <div
          className="flex-1 cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-start gap-3 mb-2">
            <h3 className="font-heading text-h4 tracking-tight flex-1">{name}</h3>
          </div>

          <div className="flex gap-4 mb-3 font-body text-body-small">
            {dauer && <span>{formatDuration(dauer)}</span>}
            {preis !== undefined && <span>{formatPrice(preis)}</span>}
          </div>

          {beschreibung && (
            <p className="font-body text-body-small leading-relaxed">
              {isExpanded ? beschreibung : truncatedDescription}
            </p>
          )}
        </div>

        {/* Right: Action Area */}
        <div className="flex items-start pt-1">
          {quantity === 0 ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onUpdateQuantity(1);
              }}
              className="px-4 py-2 bg-primary text-primary-foreground font-button text-button tracking-button hover:opacity-90 transition-opacity whitespace-nowrap min-h-[44px] min-w-[120px]"
            >
              + Hinzufügen
            </button>
          ) : (
            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => onUpdateQuantity(quantity - 1)}
                className="w-11 h-11 flex items-center justify-center border border-input bg-card hover:bg-muted transition-colors text-h5 font-button"
                aria-label="Menge verringern"
              >
                −
              </button>
              <span className="font-button text-body-large w-8 text-center">{quantity}</span>
              <button
                onClick={() => onUpdateQuantity(quantity + 1)}
                disabled={quantity >= 10}
                className="w-11 h-11 flex items-center justify-center border border-input bg-card hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed text-h5 font-button"
                aria-label="Menge erhöhen"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
