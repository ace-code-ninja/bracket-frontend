import { describe, expect, it, vi, beforeEach } from 'vitest';

import { scrollToElement, isExist, onImageError } from '@/utils/common.util';

describe('common.util', () => {
  describe('scrollToElement', () => {
    beforeEach(() => {
      // Clear the document body before each test
      document.body.innerHTML = '';
    });

    it('should scroll to element within container', () => {
      // Create container and element
      const container = document.createElement('div');
      container.id = 'container';
      container.style.width = '500px';
      container.style.height = '500px';
      container.style.overflow = 'auto';
      
      const element = document.createElement('div');
      element.id = 'element';
      element.style.marginLeft = '1000px';
      
      container.appendChild(element);
      document.body.appendChild(container);

      // Mock scrollTo
      const scrollToMock = vi.fn();
      container.scrollTo = scrollToMock;

      // Mock getBoundingClientRect
      vi.spyOn(container, 'getBoundingClientRect').mockReturnValue({
        left: 0,
        top: 0,
        right: 500,
        bottom: 500,
        width: 500,
        height: 500,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      });

      vi.spyOn(element, 'getBoundingClientRect').mockReturnValue({
        left: 1000,
        top: 0,
        right: 1100,
        bottom: 100,
        width: 100,
        height: 100,
        x: 1000,
        y: 0,
        toJSON: () => ({}),
      });

      container.scrollLeft = 0;

      scrollToElement('element', 'container');

      expect(scrollToMock).toHaveBeenCalledWith({
        left: 1000,
        behavior: 'smooth',
      });
    });

    it('should not scroll if container does not exist', () => {
      const element = document.createElement('div');
      element.id = 'element';
      document.body.appendChild(element);

      const scrollToMock = vi.fn();
      element.scrollTo = scrollToMock;

      scrollToElement('element', 'nonexistent-container');

      expect(scrollToMock).not.toHaveBeenCalled();
    });

    it('should not scroll if element does not exist', () => {
      const container = document.createElement('div');
      container.id = 'container';
      document.body.appendChild(container);

      const scrollToMock = vi.fn();
      container.scrollTo = scrollToMock;

      scrollToElement('nonexistent-element', 'container');

      expect(scrollToMock).not.toHaveBeenCalled();
    });

    it('should not scroll if both container and element do not exist', () => {
      scrollToElement('nonexistent-element', 'nonexistent-container');

      // Should not throw error
      expect(true).toBe(true);
    });
  });

  describe('isExist', () => {
    it('should return true for valid values', () => {
      expect(isExist(0)).toBe(true);
      expect(isExist('')).toBe(true);
      expect(isExist(false)).toBe(true);
      expect(isExist([])).toBe(true);
      expect(isExist({})).toBe(true);
      expect(isExist('test')).toBe(true);
      expect(isExist(123)).toBe(true);
      expect(isExist(true)).toBe(true);
    });

    it('should return false for undefined', () => {
      expect(isExist(undefined)).toBe(false);
    });

    it('should return false for null', () => {
      expect(isExist(null)).toBe(false);
    });
  });

  describe('onImageError', () => {
    it('should set opacity to 0 on image error', () => {
      const mockEvent = {
        target: {
          style: {
            opacity: '1',
          },
        },
      };

      onImageError(mockEvent);

      expect(mockEvent.target.style.opacity).toBe('0');
    });

    it('should handle event with target style', () => {
      const img = document.createElement('img');
      img.style.opacity = '1';

      const event = {
        target: img,
      };

      onImageError(event);

      expect(img.style.opacity).toBe('0');
    });
  });
});
