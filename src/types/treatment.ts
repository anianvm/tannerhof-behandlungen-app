export interface TreatmentFieldData {
  name: string;
  slug: string;
  kategorie?: string;
  dauer?: number;
  beschreibung?: string;
  preis?: number;
  'nicht-buchbar'?: boolean;
}

export interface Treatment {
  id: string;
  fieldData: TreatmentFieldData;
}

export interface TreatmentsResponse {
  items: Treatment[];
  pagination: {
    limit: number;
    offset: number;
    total: number;
  };
}

export interface SelectedTreatment {
  id: string;
  name: string;
  kategorie?: string;
  dauer?: number;
  preis: number;
  quantity: number;
}

export const CATEGORIES = [
  'Massagen + Körperbehandlungen',
  'Wassertherapien',
  'Bewegungsbehandlungen',
  'Wohlfühlen + Entspannen',
  'Packungen + Wickel',
  'Schönheit + Kosmetik',
  'Ärztliche Therapien',
  'Mental Health'
] as const;

export type Category = typeof CATEGORIES[number];
