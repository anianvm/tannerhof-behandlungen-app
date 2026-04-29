import type { SelectedTreatment } from '../../types/treatment';
import { formatPrice, formatTotalDuration } from '../../lib/format-utils';

interface Props {
  selection: SelectedTreatment[];
  onProceed: () => void;
}

export function SelectionBar({ selection, onProceed }: Props) {
  const totalItems = selection.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = selection.reduce((sum, item) => sum + (item.preis * item.quantity), 0);
  const totalDuration = selection.reduce(
    (sum, item) => sum + ((item.dauer || 0) * item.quantity),
    0
  );

  const itemLabel = totalItems === 1 ? 'Behandlung' : 'Behandlungen';

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t-2 border-input p-4 shadow-lg z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 flex-wrap md:flex-nowrap">
        <div className="flex flex-col md:flex-row gap-2 md:gap-6 font-body text-body-small md:text-body">
          <span className="font-medium">
            {totalItems} {itemLabel} ausgewählt
          </span>
          <span>{formatPrice(totalPrice)}</span>
          {totalDuration > 0 && <span>{formatTotalDuration(totalDuration)}</span>}
        </div>

        <button
          onClick={onProceed}
          disabled={totalItems === 0}
          className="px-6 py-3 bg-primary text-primary-foreground font-button text-button tracking-button hover:opacity-90 transition-opacity disabled:opacity-30 disabled:cursor-not-allowed whitespace-nowrap"
        >
          Weiter zur Anfrage
        </button>
      </div>
    </div>
  );
}
