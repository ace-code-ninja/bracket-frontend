import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useColorModeValue } from '@/components/ui/color-mode.tsx';

import { useCustomerStore } from '@/store/zustand/useCustomer.store';

import { onImageError } from '@/utils/common.util.ts';
import { addCacheBuster } from '@/utils/imageCache';

import { Logo } from '../Logo';

// Mock dependencies
vi.mock('@/components/ui/color-mode.tsx', () => ({
  useColorModeValue: vi.fn((dark, light) => dark),
}));

vi.mock('@/store/zustand/useCustomer.store', () => ({
  useCustomerStore: vi.fn(() => ({
    customer: {
      slug: 'test-customer',
    },
  })),
}));

vi.mock('@/utils/common.util.ts', () => ({
  onImageError: vi.fn(),
}));

vi.mock('@/utils/imageCache', () => ({
  addCacheBuster: vi.fn((url) => url),
}));

vi.mock('@/config/env.ts', () => ({
  env: {
    ASSETS_STORAGE_URL: 'https://assets.example.com',
  },
}));

describe('Logo', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useColorModeValue).mockReturnValue('dark');
    vi.mocked(useCustomerStore).mockReturnValue({
      customer: {
        slug: 'test-customer',
      },
    } as any);
    vi.mocked(addCacheBuster).mockImplementation((url) => url);
  });

  describe('Basic rendering', () => {
    it('should render logo image', () => {
      render(<Logo />);

      const img = screen.getByAltText('logo');
      expect(img).toBeInTheDocument();
    });

    it('should render with container div', () => {
      const { container } = render(<Logo />);

      const containerDiv = container.querySelector(
        '.flex.items-center.justify-center.p-2.h-14'
      );
      expect(containerDiv).toBeInTheDocument();
    });

    it('should apply max-h-full class to image by default', () => {
      render(<Logo />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveClass('max-h-full');
    });
  });

  describe('Custom className', () => {
    it('should apply custom className to image', () => {
      render(<Logo className='w-40' />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveClass('w-40');
      expect(img).toHaveClass('max-h-full');
    });

    it('should merge multiple custom classes', () => {
      render(<Logo className='w-40 animate-ping' />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveClass('w-40');
      expect(img).toHaveClass('animate-ping');
      expect(img).toHaveClass('max-h-full');
    });
  });

  describe('Variant prop', () => {
    it('should use light variant when specified', () => {
      render(<Logo variant='light' />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveAttribute(
        'src',
        'https://assets.example.com/logos/test-customer-light-logo.webp'
      );
    });

    it('should use dark variant when specified', () => {
      render(<Logo variant='dark' />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveAttribute(
        'src',
        'https://assets.example.com/logos/test-customer-dark-logo.webp'
      );
    });

    it('should use theme variant when no variant prop provided', () => {
      vi.mocked(useColorModeValue).mockReturnValue('light');

      render(<Logo />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveAttribute(
        'src',
        'https://assets.example.com/logos/test-customer-light-logo.webp'
      );
    });

    it('should override theme variant when variant prop is provided', () => {
      vi.mocked(useColorModeValue).mockReturnValue('light');

      render(<Logo variant='dark' />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveAttribute(
        'src',
        'https://assets.example.com/logos/test-customer-dark-logo.webp'
      );
    });
  });

  describe('Customer slug-based logo', () => {
    it('should use customer slug to build logo URL', () => {
      vi.mocked(useCustomerStore).mockReturnValue({
        customer: {
          slug: 'my-company',
        },
      } as any);

      render(<Logo variant='dark' />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveAttribute(
        'src',
        'https://assets.example.com/logos/my-company-dark-logo.webp'
      );
    });

    it('should combine customer slug with variant', () => {
      vi.mocked(useCustomerStore).mockReturnValue({
        customer: {
          slug: 'acme-corp',
        },
      } as any);

      render(<Logo variant='light' />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveAttribute(
        'src',
        'https://assets.example.com/logos/acme-corp-light-logo.webp'
      );
    });

    it('should use webp format for logo', () => {
      render(<Logo variant='dark' />);

      const img = screen.getByAltText('logo');
      expect(img.getAttribute('src')).toMatch(/\.webp$/);
    });

    it('should handle customer slug with theme variant', () => {
      vi.mocked(useCustomerStore).mockReturnValue({
        customer: {
          slug: 'test-org',
        },
      } as any);
      vi.mocked(useColorModeValue).mockReturnValue('light');

      render(<Logo />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveAttribute(
        'src',
        'https://assets.example.com/logos/test-org-light-logo.webp'
      );
    });
  });

  describe('Error handling', () => {
    it('should call onImageError when image fails to load', () => {
      render(<Logo />);

      const img = screen.getByAltText('logo');
      fireEvent.error(img);

      expect(onImageError).toHaveBeenCalledTimes(1);
    });

    it('should have onError handler attached', () => {
      render(<Logo />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveProperty('onerror');
    });
  });

  describe('Cache busting', () => {
    it('should call addCacheBuster with logo URL and customer updatedAt', () => {
      vi.mocked(useCustomerStore).mockReturnValue({
        customer: {
          slug: 'test-customer',
          updatedAt: '2024-01-01T00:00:00Z',
        },
      } as any);

      render(<Logo />);

      expect(addCacheBuster).toHaveBeenCalledWith(
        'https://assets.example.com/logos/test-customer-dark-logo.webp',
        '2024-01-01T00:00:00Z'
      );
    });

    it('should call addCacheBuster without timestamp when customer has no updatedAt', () => {
      vi.mocked(useCustomerStore).mockReturnValue({
        customer: {
          slug: 'test-customer',
        },
      } as any);

      render(<Logo />);

      expect(addCacheBuster).toHaveBeenCalledWith(
        'https://assets.example.com/logos/test-customer-dark-logo.webp',
        undefined
      );
    });

    it('should use cache-busted URL when addCacheBuster returns a value', () => {
      vi.mocked(addCacheBuster).mockReturnValue(
        'https://assets.example.com/logos/test-customer-dark-logo.webp?v=1234567890'
      );

      render(<Logo />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveAttribute(
        'src',
        'https://assets.example.com/logos/test-customer-dark-logo.webp?v=1234567890'
      );
    });

    it('should fallback to base URL when addCacheBuster returns null', () => {
      vi.mocked(addCacheBuster).mockReturnValue(null);

      render(<Logo />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveAttribute(
        'src',
        'https://assets.example.com/logos/test-customer-dark-logo.webp'
      );
    });
  });

  describe('Theme integration', () => {
    it('should call useColorModeValue with correct arguments', () => {
      render(<Logo />);

      expect(useColorModeValue).toHaveBeenCalledWith('dark', 'light');
    });

    it('should use dark theme value by default', () => {
      vi.mocked(useColorModeValue).mockReturnValue('dark');

      render(<Logo />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveAttribute(
        'src',
        'https://assets.example.com/logos/test-customer-dark-logo.webp'
      );
    });

    it('should use light theme value when theme is light', () => {
      vi.mocked(useColorModeValue).mockReturnValue('light');

      render(<Logo />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveAttribute(
        'src',
        'https://assets.example.com/logos/test-customer-light-logo.webp'
      );
    });
  });

  describe('Accessibility', () => {
    it('should have alt text for screen readers', () => {
      render(<Logo />);

      const img = screen.getByAltText('logo');
      expect(img).toHaveAttribute('alt', 'logo');
    });

    it('should be findable by role img', () => {
      render(<Logo />);

      const img = screen.getByRole('img');
      expect(img).toBeInTheDocument();
    });
  });
});
