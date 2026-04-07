import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { Share } from '../index';

const mockToast = vi.fn();

vi.mock('@/components/ui/use-toast.ts', () => ({
  useToast: () => ({
    toast: mockToast,
  }),
}));

describe('Share', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render copy link button', () => {
    render(<Share />);

    const button = screen.getByRole('button', { name: /copy link/i });
    expect(button).toBeInTheDocument();
  });

  it('should render copy icon', () => {
    render(<Share />);

    const icon = screen.getByRole('button').querySelector('svg');
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveClass('h-4', 'w-4');
  });

  it('should have correct button styling', () => {
    render(<Share />);

    const button = screen.getByRole('button', { name: /copy link/i });
    expect(button).toHaveClass('w-full', 'gap-2');
  });

  it('should render button text and icon together', () => {
    render(<Share />);

    const button = screen.getByRole('button', { name: /copy link/i });
    const span = button.querySelector('span');
    const icon = button.querySelector('svg');

    expect(span).toHaveTextContent('Copy Link');
    expect(icon).toBeInTheDocument();
  });

  it('should render container with correct styling', () => {
    render(<Share />);

    const container = screen.getByRole('button').parentElement;
    expect(container).toHaveClass('flex', 'items-center', 'space-x-2');
  });

  it('should be clickable', async () => {
    const user = userEvent.setup();
    render(<Share />);

    const button = screen.getByRole('button', { name: /copy link/i });

    // Button should be clickable without errors
    await expect(user.click(button)).resolves.not.toThrow();
  });

  it('should have CopyIcon component', () => {
    render(<Share />);

    const button = screen.getByRole('button', { name: /copy link/i });
    const svg = button.querySelector('svg.lucide-copy');

    expect(svg).toBeInTheDocument();
  });
});
