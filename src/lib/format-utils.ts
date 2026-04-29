export function formatPrice(price: number): string {
  const formatted = price >= 1000 
    ? price.toLocaleString('de-DE') 
    : price.toString();
  return `${formatted}\u00A0€`; // Non-breaking space
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}\u00A0Min.`;
  }
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (mins === 0) {
    return `${hours}h`;
  }
  
  return `${hours}h\u00A0${mins}min`;
}

export function formatTotalDuration(minutes: number): string {
  return formatDuration(minutes);
}
