// Centralizing small text cleanup avoids slightly different trim/null behavior across services.
export function cleanRequiredText(value: string): string {
  return value.trim();
}

export function cleanOptionalText(value: string | undefined): string | null {
  const cleaned = value?.trim();
  
  return cleaned ? cleaned : null;
}
