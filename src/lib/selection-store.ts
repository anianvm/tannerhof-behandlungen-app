import type { SelectedTreatment } from '../types/treatment';

const STORAGE_KEY = 'tannerhof-treatment-selection';

export function getSelection(): SelectedTreatment[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch (error) {
    console.error('Error loading selection from localStorage:', error);
    return [];
  }
}

export function saveSelection(selection: SelectedTreatment[]): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
  } catch (error) {
    console.error('Error saving selection to localStorage:', error);
  }
}

export function clearSelection(): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing selection from localStorage:', error);
  }
}
