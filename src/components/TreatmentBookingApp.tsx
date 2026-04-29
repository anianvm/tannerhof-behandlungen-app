import { useState, useEffect } from 'react';
import { BrowseTreatments } from './treatments/BrowseTreatments';
import { ReviewSelection } from './treatments/ReviewSelection';
import { BookingRequestForm } from './treatments/BookingRequestForm';
import { ConfirmationScreen } from './treatments/ConfirmationScreen';
import type { Treatment, SelectedTreatment } from '../types/treatment';
import { getSelection, saveSelection, clearSelection } from '../lib/selection-store';

type Screen = 'browse' | 'review' | 'form' | 'confirmation';

export function TreatmentBookingApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('browse');
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [selection, setSelection] = useState<SelectedTreatment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load treatments from CMS
  useEffect(() => {
    const loadTreatments = async () => {
      try {
        const response = await fetch('/api/cms/treatments');
        if (!response.ok) throw new Error('Failed to load treatments');
        const data: { items: Treatment[] } = await response.json();
        const bookable = (data.items || []).filter(
          t => !t.fieldData['nicht-buchbar'] && t.fieldData.kategorie !== 'Sonstiges (Nicht Gelistet)'
        );
        setTreatments(bookable);

        // Load selection from localStorage
        const savedSelection = getSelection();
        // Filter out treatments that no longer exist or are no longer bookable
        const validSelection = savedSelection.filter(item =>
          bookable.some(t => t.id === item.id)
        );
        setSelection(validSelection);
        if (validSelection.length !== savedSelection.length) {
          saveSelection(validSelection);
        }
      } catch (err) {
        setError('Fehler beim Laden der Behandlungen');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadTreatments();
  }, []);

  // Save selection whenever it changes
  useEffect(() => {
    saveSelection(selection);
  }, [selection]);

  const updateSelection = (newSelection: SelectedTreatment[]) => {
    setSelection(newSelection);
  };

  const handleSubmitSuccess = () => {
    clearSelection();
    setSelection([]);
    setCurrentScreen('confirmation');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-body-large font-body">Lädt...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="text-body-large font-body mb-4">{error}</div>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-primary text-primary-foreground font-button tracking-button hover:opacity-90 transition-opacity"
          >
            Neu laden
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {currentScreen === 'browse' && (
        <BrowseTreatments
          treatments={treatments}
          selection={selection}
          onUpdateSelection={updateSelection}
          onProceedToReview={() => setCurrentScreen('review')}
        />
      )}
      {currentScreen === 'review' && (
        <ReviewSelection
          selection={selection}
          onUpdateSelection={updateSelection}
          onBack={() => setCurrentScreen('browse')}
          onProceed={() => setCurrentScreen('form')}
        />
      )}
      {currentScreen === 'form' && (
        <BookingRequestForm
          selection={selection}
          onBack={() => setCurrentScreen('review')}
          onSuccess={handleSubmitSuccess}
        />
      )}
      {currentScreen === 'confirmation' && (
        <ConfirmationScreen />
      )}
    </div>
  );
}

