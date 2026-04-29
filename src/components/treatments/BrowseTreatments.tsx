import { useState, useMemo } from 'react';
import type { Treatment, SelectedTreatment, Category } from '../../types/treatment';
import { CATEGORIES } from '../../types/treatment';
import { TreatmentCard } from './TreatmentCard';
import { SelectionBar } from './SelectionBar';

interface Props {
  treatments: Treatment[];
  selection: SelectedTreatment[];
  onUpdateSelection: (selection: SelectedTreatment[]) => void;
  onProceedToReview: () => void;
}

export function BrowseTreatments({ treatments, selection, onUpdateSelection, onProceedToReview }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Alle'>('Alle');

  const filteredTreatments = useMemo(() => {
    return selectedCategory === 'Alle'
      ? treatments
      : treatments.filter(t => t.fieldData.kategorie === selectedCategory);
  }, [treatments, selectedCategory]);

  const groupedTreatments = useMemo(() => {
    const groups: Record<string, Treatment[]> = {};
    filteredTreatments.forEach(treatment => {
      const category = treatment.fieldData.kategorie || 'Sonstiges';
      if (!groups[category]) groups[category] = [];
      groups[category].push(treatment);
    });
    return groups;
  }, [filteredTreatments]);

  const getQuantity = (treatmentId: string): number => {
    return selection.find(s => s.id === treatmentId)?.quantity || 0;
  };

  const updateQuantity = (treatment: Treatment, newQuantity: number) => {
    const quantity = Math.max(0, Math.min(10, newQuantity));
    
    if (quantity === 0) {
      onUpdateSelection(selection.filter(s => s.id !== treatment.id));
    } else {
      const existing = selection.find(s => s.id === treatment.id);
      if (existing) {
        onUpdateSelection(
          selection.map(s =>
            s.id === treatment.id ? { ...s, quantity } : s
          )
        );
      } else {
        onUpdateSelection([
          ...selection,
          {
            id: treatment.id,
            name: treatment.fieldData.name,
            kategorie: treatment.fieldData.kategorie,
            dauer: treatment.fieldData.dauer,
            preis: treatment.fieldData.preis || 0,
            quantity
          }
        ]);
      }
    }
  };

  const sortedCategories = Object.keys(groupedTreatments).sort((a, b) => {
    const aIndex = CATEGORIES.indexOf(a as Category);
    const bIndex = CATEGORIES.indexOf(b as Category);
    if (aIndex === -1 && bIndex === -1) return 0;
    if (aIndex === -1) return 1;
    if (bIndex === -1) return -1;
    return aIndex - bIndex;
  });

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12 pb-32">
        {/* Intro */}
        <div className="mb-8 md:mb-12">
          <h1 className="font-heading text-h1 tracking-tight mb-4">Behandlungsanfrage</h1>
          <p className="font-body text-body-large leading-relaxed max-w-3xl">
            Stellen Sie Ihre persönliche Behandlungsauswahl zusammen und senden Sie uns eine
            unverbindliche Anfrage. Unser Spa-Team wird Ihre Wünsche prüfen und Ihnen zeitnah
            konkrete Termine bestätigen.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-8 overflow-x-auto -mx-4 px-4">
          <div className="flex gap-2 flex-wrap md:flex-wrap min-w-max md:min-w-0">
            <button
              onClick={() => setSelectedCategory('Alle')}
              className={`px-4 py-2 font-button text-button tracking-button transition-all whitespace-nowrap ${
                selectedCategory === 'Alle'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-transparent text-foreground border border-input hover:bg-muted'
              }`}
            >
              Alle
            </button>
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 font-button text-button tracking-button transition-all whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-transparent text-foreground border border-input hover:bg-muted'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Treatment Groups */}
        {sortedCategories.length === 0 ? (
          <div className="text-center py-12">
            <p className="font-body text-body-large">Keine Behandlungen gefunden.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {sortedCategories.map(category => (
              <div key={category}>
                <h2 className="font-heading text-h2 tracking-tight mb-6">{category}</h2>
                <div className="space-y-4">
                  {groupedTreatments[category].map(treatment => (
                    <TreatmentCard
                      key={treatment.id}
                      treatment={treatment}
                      quantity={getQuantity(treatment.id)}
                      onUpdateQuantity={(qty) => updateQuantity(treatment, qty)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Selection Bar */}
      {selection.length > 0 && (
        <SelectionBar
          selection={selection}
          onProceed={onProceedToReview}
        />
      )}
    </>
  );
}
