import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ClickableWrapper } from '../ClickableWrapper';

const mockNavigate = vi.fn();

vi.mock('@tanstack/react-router', () => ({
  useNavigate: () => mockNavigate,
  useParams: () => ({ bracketId: 'bracket-abc' }),
}));

describe('ClickableWrapper', () => {
  describe('Basic rendering', () => {
    it('should render children', () => {
      render(
        <ClickableWrapper userId='user-123'>
          <div>Test Content</div>
        </ClickableWrapper>
      );

      expect(screen.getByText('Test Content')).toBeInTheDocument();
    });

    it('should render as a button', () => {
      render(
        <ClickableWrapper userId='user-123'>
          <div>Test Content</div>
        </ClickableWrapper>
      );

      expect(screen.getByRole('button')).toBeInTheDocument();
    });
  });

  describe('Navigation on click', () => {
    it('should navigate to bracket view with userId on click', () => {
      render(
        <ClickableWrapper userId='user-123'>
          <div>Test Content</div>
        </ClickableWrapper>
      );

      fireEvent.click(screen.getByRole('button'));

      expect(mockNavigate).toHaveBeenCalledWith({
        to: '/bracket/$id/view',
        params: { id: 'bracket-abc' },
        search: { user: 'user-123' },
      });
    });

    it('should navigate with correct userId for each wrapper', () => {
      const { container } = render(
        <>
          <ClickableWrapper userId='user-1'>
            <div>User 1</div>
          </ClickableWrapper>
          <ClickableWrapper userId='user-2'>
            <div>User 2</div>
          </ClickableWrapper>
        </>
      );

      const buttons = container.querySelectorAll('button');

      fireEvent.click(buttons[0]);
      expect(mockNavigate).toHaveBeenLastCalledWith(
        expect.objectContaining({ search: { user: 'user-1' } })
      );

      fireEvent.click(buttons[1]);
      expect(mockNavigate).toHaveBeenLastCalledWith(
        expect.objectContaining({ search: { user: 'user-2' } })
      );
    });

    it('should use bracketId from route params in navigation', () => {
      render(
        <ClickableWrapper userId='user-xyz'>
          <div>Content</div>
        </ClickableWrapper>
      );

      fireEvent.click(screen.getByRole('button'));

      expect(mockNavigate).toHaveBeenCalledWith(
        expect.objectContaining({ params: { id: 'bracket-abc' } })
      );
    });
  });
});
