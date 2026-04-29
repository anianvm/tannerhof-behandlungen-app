import { useState } from 'react';
import type { SelectedTreatment } from '../../types/treatment';
import { formatPrice, formatTotalDuration } from '../../lib/format-utils';

interface Props {
  selection: SelectedTreatment[];
  onBack: () => void;
  onSuccess: () => void;
}

interface FormData {
  anreiseDatum: string;
  abreiseDatum: string;
  terminwunsch: string;
  anrede: string;
  vorname: string;
  nachname: string;
  email: string;
  telefon: string;
  zimmerreservierung: string;
  gdprConsent: boolean;
}

export function BookingRequestForm({ selection, onBack, onSuccess }: Props) {
  const [summaryExpanded, setSummaryExpanded] = useState(
    typeof window !== 'undefined' && window.innerWidth >= 768
  );
  const [formData, setFormData] = useState<FormData>({
    anreiseDatum: '',
    abreiseDatum: '',
    terminwunsch: '',
    anrede: '',
    vorname: '',
    nachname: '',
    email: '',
    telefon: '',
    zimmerreservierung: '',
    gdprConsent: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalItems = selection.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = selection.reduce((sum, item) => sum + (item.preis * item.quantity), 0);
  const totalDuration = selection.reduce(
    (sum, item) => sum + ((item.dauer || 0) * item.quantity),
    0
  );

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minAnreise = tomorrow.toISOString().split('T')[0];

  const minAbreise = formData.anreiseDatum
    ? new Date(new Date(formData.anreiseDatum).getTime() + 86400000).toISOString().split('T')[0]
    : '';

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.anreiseDatum) {
      newErrors.anreiseDatum = 'Bitte wählen Sie ein Anreisedatum';
    }
    if (!formData.abreiseDatum) {
      newErrors.abreiseDatum = 'Bitte wählen Sie ein Abreisedatum';
    } else if (formData.anreiseDatum && formData.abreiseDatum <= formData.anreiseDatum) {
      newErrors.abreiseDatum = 'Abreisedatum muss nach dem Anreisedatum liegen';
    }
    if (!formData.vorname.trim()) {
      newErrors.vorname = 'Bitte geben Sie Ihren Vornamen ein';
    }
    if (!formData.nachname.trim()) {
      newErrors.nachname = 'Bitte geben Sie Ihren Nachnamen ein';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Bitte geben Sie Ihre E-Mail-Adresse ein';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Bitte geben Sie eine gültige E-Mail-Adresse ein';
    }
    if (!formData.zimmerreservierung.trim()) {
      newErrors.zimmerreservierung = 'Bitte geben Sie den Namen auf der Zimmerreservierung ein';
    }
    if (!formData.gdprConsent) {
      newErrors.gdprConsent = 'Bitte stimmen Sie der Datenschutzerklärung zu';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/submit-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formData,
          selection,
          totals: { totalItems, totalPrice, totalDuration }
        })
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      onSuccess();
    } catch (error) {
      console.error('Submission error:', error);
      alert('Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <div className="min-h-screen max-w-3xl mx-auto px-4 py-8 md:py-12">
      <h1 className="font-heading text-3xl md:text-4xl mb-8">Anfrage absenden</h1>

      {/* Treatment Summary */}
      <div className="bg-white border border-black mb-8">
        <button
          onClick={() => setSummaryExpanded(!summaryExpanded)}
          className="w-full p-4 md:p-6 flex justify-between items-center font-button hover:bg-black/5 transition-colors"
        >
          <span className="text-lg">
            {totalItems} {totalItems === 1 ? 'Behandlung' : 'Behandlungen'} – {formatPrice(totalPrice)}
          </span>
          <span className="text-2xl">{summaryExpanded ? '−' : '+'}</span>
        </button>
        
        {summaryExpanded && (
          <div className="border-t border-black p-4 md:p-6 space-y-3">
            {selection.map(item => {
              const lineTotal = item.preis * item.quantity;
              return (
                <div key={item.id} className="flex justify-between font-body text-sm">
                  <span>
                    {item.quantity}× {item.name}
                  </span>
                  <span>{formatPrice(lineTotal)}</span>
                </div>
              );
            })}
            <div className="border-t border-gray-300 pt-3 flex justify-between font-medium">
              <span>Gesamt</span>
              <div className="text-right">
                <div>{formatPrice(totalPrice)}</div>
                {totalDuration > 0 && (
                  <div className="text-sm font-normal text-gray-600">
                    {formatTotalDuration(totalDuration)}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Dates */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block font-body text-sm mb-2">
              Anreise Datum <span className="text-red-600">*</span>
            </label>
            <input
              type="date"
              value={formData.anreiseDatum}
              onChange={(e) => updateField('anreiseDatum', e.target.value)}
              min={minAnreise}
              className="w-full px-4 py-3 border border-black font-body focus:outline-none focus:ring-2 focus:ring-black"
            />
            {errors.anreiseDatum && (
              <p className="text-red-600 text-sm mt-1">{errors.anreiseDatum}</p>
            )}
          </div>
          
          <div>
            <label className="block font-body text-sm mb-2">
              Abreise Datum <span className="text-red-600">*</span>
            </label>
            <input
              type="date"
              value={formData.abreiseDatum}
              onChange={(e) => updateField('abreiseDatum', e.target.value)}
              min={minAbreise}
              className="w-full px-4 py-3 border border-black font-body focus:outline-none focus:ring-2 focus:ring-black"
            />
            {errors.abreiseDatum && (
              <p className="text-red-600 text-sm mt-1">{errors.abreiseDatum}</p>
            )}
          </div>
        </div>

        {/* Terminwunsch */}
        <div>
          <label className="block font-body text-sm mb-2">
            Haben Sie Wunschtermine oder Präferenzen für die Behandlungen?
          </label>
          <textarea
            value={formData.terminwunsch}
            onChange={(e) => updateField('terminwunsch', e.target.value)}
            rows={3}
            className="w-full px-4 py-3 border border-black font-body focus:outline-none focus:ring-2 focus:ring-black resize-none"
            placeholder="z.B. vormittags bevorzugt, nicht am Abreisetag..."
          />
        </div>

        {/* Anrede */}
        <div>
          <label className="block font-body text-sm mb-2">Anrede</label>
          <select
            value={formData.anrede}
            onChange={(e) => updateField('anrede', e.target.value)}
            className="w-full px-4 py-3 border border-black font-body focus:outline-none focus:ring-2 focus:ring-black bg-white"
          >
            <option value="">Bitte wählen</option>
            <option value="Frau">Frau</option>
            <option value="Herr">Herr</option>
            <option value="Divers">Divers</option>
          </select>
        </div>

        {/* Name */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block font-body text-sm mb-2">
              Vorname <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={formData.vorname}
              onChange={(e) => updateField('vorname', e.target.value)}
              className="w-full px-4 py-3 border border-black font-body focus:outline-none focus:ring-2 focus:ring-black"
            />
            {errors.vorname && (
              <p className="text-red-600 text-sm mt-1">{errors.vorname}</p>
            )}
          </div>
          
          <div>
            <label className="block font-body text-sm mb-2">
              Nachname <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={formData.nachname}
              onChange={(e) => updateField('nachname', e.target.value)}
              className="w-full px-4 py-3 border border-black font-body focus:outline-none focus:ring-2 focus:ring-black"
            />
            {errors.nachname && (
              <p className="text-red-600 text-sm mt-1">{errors.nachname}</p>
            )}
          </div>
        </div>

        {/* Contact */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block font-body text-sm mb-2">
              E-Mail <span className="text-red-600">*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
              className="w-full px-4 py-3 border border-black font-body focus:outline-none focus:ring-2 focus:ring-black"
            />
            {errors.email && (
              <p className="text-red-600 text-sm mt-1">{errors.email}</p>
            )}
          </div>
          
          <div>
            <label className="block font-body text-sm mb-2">Telefon / Mobil</label>
            <input
              type="tel"
              value={formData.telefon}
              onChange={(e) => updateField('telefon', e.target.value)}
              className="w-full px-4 py-3 border border-black font-body focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        {/* Zimmerreservierung */}
        <div>
          <label className="block font-body text-sm mb-2">
            Name auf Zimmerreservierung <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            value={formData.zimmerreservierung}
            onChange={(e) => updateField('zimmerreservierung', e.target.value)}
            className="w-full px-4 py-3 border border-black font-body focus:outline-none focus:ring-2 focus:ring-black"
          />
          <p className="text-sm text-gray-600 mt-1">
            Auf welchen Namen wurde Ihre Zimmerreservierung gebucht?
          </p>
          {errors.zimmerreservierung && (
            <p className="text-red-600 text-sm mt-1">{errors.zimmerreservierung}</p>
          )}
        </div>

        {/* GDPR */}
        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.gdprConsent}
              onChange={(e) => updateField('gdprConsent', e.target.checked)}
              className="mt-1 w-5 h-5 border-2 border-black focus:ring-2 focus:ring-black"
            />
            <span className="font-body text-sm leading-relaxed">
              Ich habe die Datenschutzerklärung zur Kenntnis genommen. Ich stimme zu, dass meine 
              Angaben und Daten zur Beantwortung meiner Anfrage elektronisch erhoben und gespeichert 
              werden. <span className="text-red-600">*</span>
            </span>
          </label>
          {errors.gdprConsent && (
            <p className="text-red-600 text-sm mt-1">{errors.gdprConsent}</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-4 flex-col sm:flex-row pt-4">
          <button
            type="button"
            onClick={onBack}
            disabled={isSubmitting}
            className="px-6 py-3 bg-transparent border border-black text-black font-button hover:bg-black/5 transition-colors disabled:opacity-50"
          >
            Zurück
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-3 bg-black text-[#fcf8f2] font-button hover:opacity-90 transition-opacity disabled:opacity-50 flex-1 sm:flex-none"
          >
            {isSubmitting ? 'Wird gesendet...' : 'Anfrage absenden'}
          </button>
        </div>
      </form>
    </div>
  );
}
