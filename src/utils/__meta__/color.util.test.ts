import { describe, expect, it } from 'vitest';

import { getContrastColor, getLuminance, hexToRgb } from '../color.util';

describe('hexToRgb', () => {
  it('should convert full hex color to RGB', () => {
    expect(hexToRgb('#FF0000')).toEqual({ r: 255, g: 0, b: 0 });
    expect(hexToRgb('#00FF00')).toEqual({ r: 0, g: 255, b: 0 });
    expect(hexToRgb('#0000FF')).toEqual({ r: 0, g: 0, b: 255 });
  });

  it('should convert hex color without # to RGB', () => {
    expect(hexToRgb('FF0000')).toEqual({ r: 255, g: 0, b: 0 });
    expect(hexToRgb('FFFFFF')).toEqual({ r: 255, g: 255, b: 255 });
  });

  it('should convert short hex format to RGB', () => {
    expect(hexToRgb('#F00')).toEqual({ r: 255, g: 0, b: 0 });
    expect(hexToRgb('#0F0')).toEqual({ r: 0, g: 255, b: 0 });
    expect(hexToRgb('#00F')).toEqual({ r: 0, g: 0, b: 255 });
    expect(hexToRgb('#FFF')).toEqual({ r: 255, g: 255, b: 255 });
  });

  it('should handle lowercase hex values', () => {
    expect(hexToRgb('#ff0000')).toEqual({ r: 255, g: 0, b: 0 });
    expect(hexToRgb('#abc')).toEqual({ r: 170, g: 187, b: 204 });
  });

  it('should return null for invalid hex colors', () => {
    expect(hexToRgb('invalid')).toBeNull();
    expect(hexToRgb('#GGG')).toBeNull();
    expect(hexToRgb('#12345')).toBeNull();
    expect(hexToRgb('#1234567')).toBeNull();
    expect(hexToRgb('')).toBeNull();
  });

  it('should return null for null or undefined input', () => {
    expect(hexToRgb(null as any)).toBeNull();
    expect(hexToRgb(undefined as any)).toBeNull();
  });
});

describe('getLuminance', () => {
  it('should calculate luminance for pure colors', () => {
    // Pure red
    const redLuminance = getLuminance(255, 0, 0);
    expect(redLuminance).toBeCloseTo(0.2126, 4);

    // Pure green
    const greenLuminance = getLuminance(0, 255, 0);
    expect(greenLuminance).toBeCloseTo(0.7152, 4);

    // Pure blue
    const blueLuminance = getLuminance(0, 0, 255);
    expect(blueLuminance).toBeCloseTo(0.0722, 4);
  });

  it('should calculate luminance for white and black', () => {
    // White should have luminance close to 1
    const whiteLuminance = getLuminance(255, 255, 255);
    expect(whiteLuminance).toBeCloseTo(1, 4);

    // Black should have luminance of 0
    const blackLuminance = getLuminance(0, 0, 0);
    expect(blackLuminance).toBe(0);
  });

  it('should calculate luminance for gray colors', () => {
    // Mid gray
    const grayLuminance = getLuminance(128, 128, 128);
    expect(grayLuminance).toBeGreaterThan(0);
    expect(grayLuminance).toBeLessThan(1);
  });
});

describe('getContrastColor', () => {
  describe('Light backgrounds should return black text', () => {
    it('should return black for white background', () => {
      expect(getContrastColor('#FFFFFF')).toBe('#000000');
      expect(getContrastColor('#FFF')).toBe('#000000');
    });

    it('should return black for light yellow', () => {
      expect(getContrastColor('#FFFF00')).toBe('#000000');
    });

    it('should return black for light cyan', () => {
      expect(getContrastColor('#00FFFF')).toBe('#000000');
    });

    it('should return black for light gray', () => {
      expect(getContrastColor('#CCCCCC')).toBe('#000000');
    });
  });

  describe('Dark backgrounds should return white text', () => {
    it('should return white for black background', () => {
      expect(getContrastColor('#000000')).toBe('#FFFFFF');
    });

    it('should return white for dark red', () => {
      expect(getContrastColor('#8B0000')).toBe('#FFFFFF');
    });

    it('should return white for dark blue', () => {
      expect(getContrastColor('#000080')).toBe('#FFFFFF');
    });

    it('should return white for dark purple', () => {
      expect(getContrastColor('#BF15DA')).toBe('#FFFFFF');
    });

    it('should return white for dark gray', () => {
      expect(getContrastColor('#333333')).toBe('#FFFFFF');
    });
  });

  describe('Edge cases', () => {
    it('should return white for null or undefined', () => {
      expect(getContrastColor(null)).toBe('#FFFFFF');
      expect(getContrastColor(undefined)).toBe('#FFFFFF');
    });

    it('should return white for empty string', () => {
      expect(getContrastColor('')).toBe('#FFFFFF');
    });

    it('should return white for invalid hex color', () => {
      expect(getContrastColor('invalid')).toBe('#FFFFFF');
      expect(getContrastColor('#GGG')).toBe('#FFFFFF');
      expect(getContrastColor('not-a-color')).toBe('#FFFFFF');
    });
  });

  describe('Real-world color examples', () => {
    it('should handle common brand colors correctly', () => {
      // Facebook blue (dark) -> white text
      expect(getContrastColor('#1877F2')).toBe('#FFFFFF');

      // Twitter blue (medium) -> white text
      expect(getContrastColor('#1DA1F2')).toBe('#FFFFFF');

      // Instagram gradient pink (medium) -> white text
      expect(getContrastColor('#E1306C')).toBe('#FFFFFF');

      // YouTube red (medium-dark) -> white text
      expect(getContrastColor('#FF0000')).toBe('#FFFFFF');
    });
  });
});
