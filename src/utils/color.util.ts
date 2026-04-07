/**
 * Converts a hex color to RGB values
 * @param hex - Hex color string (e.g., "#FF0000" or "#F00")
 * @returns RGB object with r, g, b values (0-255) or null if invalid
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  if (!hex) return null;

  // Remove # if present
  const cleanHex = hex.replace(/^#/, '');

  // Handle short format (#FFF)
  let fullHex = cleanHex;
  if (cleanHex.length === 3) {
    fullHex = cleanHex
      .split('')
      .map((char) => char + char)
      .join('');
  }

  // Validate hex format
  if (!/^[0-9A-Fa-f]{6}$/.test(fullHex)) {
    return null;
  }

  // Parse RGB values
  const r = parseInt(fullHex.substring(0, 2), 16);
  const g = parseInt(fullHex.substring(2, 4), 16);
  const b = parseInt(fullHex.substring(4, 6), 16);

  return { r, g, b };
}

/**
 * Calculates the relative luminance of an RGB color
 * Based on WCAG 2.1 formula: https://www.w3.org/TR/WCAG21/#dfn-relative-luminance
 * @param r - Red value (0-255)
 * @param g - Green value (0-255)
 * @param b - Blue value (0-255)
 * @returns Relative luminance (0-1)
 */
export function getLuminance(r: number, g: number, b: number): number {
  // Convert to 0-1 range
  const [rs, gs, bs] = [r, g, b].map((val) => {
    const normalized = val / 255;
    // Apply gamma correction
    return normalized <= 0.03928
      ? normalized / 12.92
      : Math.pow((normalized + 0.055) / 1.055, 2.4);
  });

  // Calculate relative luminance using WCAG formula
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/**
 * Determines whether to use black or white text based on background color
 * @param backgroundColor - Hex color string (e.g., "#FF0000")
 * @returns "#000000" for black text or "#FFFFFF" for white text
 */
export function getContrastColor(
  backgroundColor: string | null | undefined
): string {
  if (!backgroundColor) {
    return '#FFFFFF'; // Default to white if no color provided
  }

  const rgb = hexToRgb(backgroundColor);
  if (!rgb) {
    return '#FFFFFF'; // Default to white if invalid color
  }

  const luminance = getLuminance(rgb.r, rgb.g, rgb.b);

  // Use threshold of 0.5 for luminance
  // Lighter backgrounds (luminance > 0.5) get black text
  // Darker backgrounds (luminance <= 0.5) get white text
  return luminance > 0.5 ? '#000000' : '#FFFFFF';
}
