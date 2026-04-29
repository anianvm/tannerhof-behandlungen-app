import type { SelectedTreatment } from '../../types/treatment';
import { formatPrice, formatTotalDuration } from '../../lib/format-utils';

interface Props {
  selection: SelectedTreatment[];
  onUpdateSelection: (selection: SelectedTreatment[]) => void;
  onBack: () => void;
  onProceed: () => void;
}

export function ReviewSelection({ selection, onUpdateSelection, onBack, onProceed }: Props) {
  const updateQuantity = (id: string, newQuantity: number) => {
    const quantity = Math.max(0, Math.min(10, newQuantity));
    
    if (quantity === 0) {
      onUpdateSelection(selection.filter(s => s.id !== id));
    } else {
      onUpdateSelection(
        selection.map(s => (s.id === id ? { ...s, quantity } : s))
      );
    }
  };

  const totalItems = selection.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = selection.reduce((sum, item) => sum + (item.preis * item.quantity), 0);
  const totalDuration = selection.reduce(
    (sum, item) => sum + ((item.dauer || 0) * item.quantity),
    0
  );

  if (selection.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <p className="font-body text-lg mb-6">Noch keine Behandlungen ausgewählt</p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-transparent border border-black text-black font-button hover:bg-black/5 transition-colors"
          >
            Zurück zur Auswahl
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-4xl mx-auto px-4 py-8 md:py-12 pb-32">
      <h1 className="font-heading text-3xl md:text-4xl mb-8">Ihre Auswahl</h1>

      <div className="space-y-4 mb-8">
        {selection.map((item) => {
          const lineTotal = item.preis * item.quantity;
          
          return (
            <div
              key={item.id}
              className="bg-white border border-black p-4 md:p-6"
            >
              <div className="flex gap-4 justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-heading text-lg md:text-xl mb-2">{item.name}</h3>
                  {item.kategorie && (
                    <span className="inline-block text-xs font-body px-2 py-1 bg-gray-100 mb-2">
                      {item.kategorie}
                    </span>
                  )}
                  <div className="font-body text-sm space-y-1">
                    {item.dauer && <div>Dauer: {item.dauer} Min.</div>}
                    <div>Preis: {formatPrice(item.preis)}</div>
                    <div className="font-medium mt-2">
                      {item.quantity} × {formatPrice(item.preis)} = {formatPrice(lineTotal)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-11 h-11 flex items-center justify-center border border-black bg-white hover:bg-black/5 transition-colors text-xl font-button"
                    aria-label="Menge verringern"
                  >
                    −
                  </button>
                  <span className="font-button text-lg w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    disabled={item.quantity >= 10}
                    className="w-11 h-11 flex items-center justify-center border border-black bg-white hover:bg-black/5 transition-colors disabled:opacity-30 disabled:cursor-not-allowed text-xl font-button"
                    aria-label="Menge erhöhen"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Totals */}
      <div className="bg-gray-50 border border-black p-6 mb-8">
        <div className="space-y-2 font-body">
          <div className="flex justify-between">
            <span>Anzahl Behandlungen:</span>
            <span className="font-medium">{totalItems}</span>
          </div>
          {totalDuration > 0 && (
            <div className="flex justify-between">
              <span>Gesamtdauer:</span>
              <span className="font-medium">{formatTotalDuration(totalDuration)}</span>
            </div>
          )}
          <div className="flex justify-between text-lg pt-2 border-t border-gray-300">
            <span className="font-medium">Gesamtpreis:</span>
            <span className="font-medium">{formatPrice(totalPrice)}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 flex-col sm:flex-row">
        <button
          onClick={onBack}
          className="px-6 py-3 bg-transparent border border-black text-black font-button hover:bg-black/5 transition-colors"
        >
          Zurück zur Auswahl
        </button>
        <button
          onClick={onProceed}
          className="px-6 py-3 bg-black text-[#fcf8f2] font-button hover:opacity-90 transition-opacity flex-1 sm:flex-none"
        >
          Anfrage absenden
        </button>
      </div>
    </div>
  );
}
