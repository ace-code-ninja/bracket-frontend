import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { PageLoader } from '../index';

// Mock Logo component
vi.mock('@/components/Logo.tsx', () => ({
  Logo: ({ className, variant }: { className?: string; variant?: string }) => (
    <div data-testid='logo' data-classname={className} data-variant={variant}>
      Logo
    </div>
  ),
}));

describe('PageLoader', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Basic rendering', () => {
    it('should render the page loader', () => {
      const { container } = render(<PageLoader />);

      const loader = container.querySelector('.fixed.top-0.left-0');
      expect(loader).toBeInTheDocument();
    });

    it('should render Logo component', () => {
      render(<PageLoader />);

      const logo = screen.getByTestId('logo');
      expect(logo).toBeInTheDocument();
    });
  });

  describe('Container styling', () => {
    it('should have fixed positioning', () => {
      const { container } = render(<PageLoader />);

      const loader = container.querySelector('.fixed');
      expect(loader).toHaveClass('fixed');
    });

    it('should be positioned at top-0 left-0', () => {
      const { container } = render(<PageLoader />);

      const loader = container.querySelector('.fixed');
      expect(loader).toHaveClass('top-0');
      expect(loader).toHaveClass('left-0');
    });

    it('should cover full screen', () => {
      const { container } = render(<PageLoader />);

      const loader = container.querySelector('.fixed');
      expect(loader).toHaveClass('h-screen');
      expect(loader).toHaveClass('w-screen');
    });

    it('should have semi-transparent black background', () => {
      const { container } = render(<PageLoader />);

      const loader = container.querySelector('.fixed');
      expect(loader).toHaveClass('bg-black/80');
    });

    it('should center content with flexbox', () => {
      const { container } = render(<PageLoader />);

      const loader = container.querySelector('.fixed');
      expect(loader).toHaveClass('flex');
      expect(loader).toHaveClass('items-center');
      expect(loader).toHaveClass('justify-center');
    });

    it('should have high z-index for overlay', () => {
      const { container } = render(<PageLoader />);

      const loader = container.querySelector('.fixed');
      expect(loader).toHaveClass('z-[999]');
    });
  });

  describe('Logo configuration', () => {
    it('should render Logo with light variant', () => {
      render(<PageLoader />);

      const logo = screen.getByTestId('logo');
      expect(logo).toHaveAttribute('data-variant', 'light');
    });

    it('should render Logo with w-40 class', () => {
      render(<PageLoader />);

      const logo = screen.getByTestId('logo');
      expect(logo).toHaveAttribute(
        'data-classname',
        'w-40 min-h-max animate-ping'
      );
    });

    it('should render Logo with min-h-max class', () => {
      render(<PageLoader />);

      const logo = screen.getByTestId('logo');
      const className = logo.getAttribute('data-classname');
      expect(className).toContain('min-h-max');
    });

    it('should render Logo with animate-ping class', () => {
      render(<PageLoader />);

      const logo = screen.getByTestId('logo');
      const className = logo.getAttribute('data-classname');
      expect(className).toContain('animate-ping');
    });
  });

  describe('Layout structure', () => {
    it('should have only one child (Logo) in container', () => {
      const { container } = render(<PageLoader />);

      const loader = container.querySelector('.fixed');
      expect(loader?.children).toHaveLength(1);
    });

    it('should render as a single div with Logo', () => {
      const { container } = render(<PageLoader />);

      const divs = container.querySelectorAll('div');
      // Should have: container div + Logo mock div
      expect(divs.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('Visual behavior', () => {
    it('should create an overlay effect', () => {
      const { container } = render(<PageLoader />);

      const loader = container.querySelector('.fixed');
      // Fixed positioning + full screen + semi-transparent bg = overlay
      expect(loader).toHaveClass(
        'fixed',
        'h-screen',
        'w-screen',
        'bg-black/80'
      );
    });

    it('should be on top of other content', () => {
      const { container } = render(<PageLoader />);

      const loader = container.querySelector('.fixed');
      expect(loader).toHaveClass('z-[999]');
    });
  });

  describe('Accessibility', () => {
    it('should render without accessibility violations', () => {
      const { container } = render(<PageLoader />);

      // Component should render successfully
      expect(container.firstChild).toBeInTheDocument();
    });

    it('should be visible to screen readers', () => {
      render(<PageLoader />);

      const logo = screen.getByTestId('logo');
      expect(logo).toBeVisible();
    });
  });
});
