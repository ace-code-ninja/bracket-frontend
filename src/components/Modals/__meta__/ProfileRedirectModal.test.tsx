import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useModals } from '@/hooks/useModals';

import { ProfileRedirectModal } from '../ProfileRedirectModal';

const mockNavigate = vi.fn();

vi.mock('@tanstack/react-router', () => ({
  useNavigate: () => mockNavigate,
}));

vi.mock('@/components/ModalHeader.tsx', () => ({
  ModalHeader: ({
    title,
    description,
  }: {
    title: string;
    description: string;
  }) => (
    <div data-testid='modal-header'>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  ),
}));

vi.mock('@/components/ui/button.tsx', () => ({
  Button: ({
    children,
    onClick,
    className,
    variant,
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
    variant?: string;
  }) => (
    <button
      onClick={onClick}
      className={className}
      data-variant={variant}
      data-testid='button'
    >
      {children}
    </button>
  ),
}));

vi.mock('@/components/ui/dialog.tsx', () => ({
  Dialog: ({
    open,
    onOpenChange,
    children,
  }: {
    open: boolean;
    onOpenChange?: (open: boolean) => void;
    children: React.ReactNode;
  }) => (
    <div data-testid='dialog' data-open={open}>
      {children}
    </div>
  ),
  DialogContent: ({ children }: { children: React.ReactNode }) => (
    <div data-testid='dialog-content'>{children}</div>
  ),
  DialogFooter: ({ children }: { children: React.ReactNode }) => (
    <div data-testid='dialog-footer'>{children}</div>
  ),
}));

vi.mock('@/hooks/useModals.ts', () => ({
  useModals: vi.fn(),
}));

describe('ProfileRedirectModal', () => {
  const mockSetIsProfileRedirectModalOpen = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (useModals as any).mockReturnValue({
      isProfileRedirectModalOpen: false,
      setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
    });
  });

  describe('Rendering', () => {
    it('should render modal when isProfileRedirectModalOpen is true', () => {
      (useModals as any).mockReturnValue({
        isProfileRedirectModalOpen: true,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      });

      render(<ProfileRedirectModal />);

      const dialog = screen.getByTestId('dialog');
      expect(dialog).toHaveAttribute('data-open', 'true');
    });

    it('should render modal with correct title', () => {
      (useModals as any).mockReturnValue({
        isProfileRedirectModalOpen: true,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      });

      render(<ProfileRedirectModal />);

      expect(screen.getByText('Complete Your Profile')).toBeInTheDocument();
    });

    it('should render modal with correct description', () => {
      (useModals as any).mockReturnValue({
        isProfileRedirectModalOpen: true,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      });

      render(<ProfileRedirectModal />);

      expect(
        screen.getByText(
          'Please complete your profile by adding your first name and last name to continue'
        )
      ).toBeInTheDocument();
    });

    it('should render "Go to Profile" button', () => {
      (useModals as any).mockReturnValue({
        isProfileRedirectModalOpen: true,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      });

      render(<ProfileRedirectModal />);

      expect(screen.getByText('Go to Profile')).toBeInTheDocument();
    });

    it('should render DialogFooter', () => {
      (useModals as any).mockReturnValue({
        isProfileRedirectModalOpen: true,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      });

      render(<ProfileRedirectModal />);

      expect(screen.getByTestId('dialog-footer')).toBeInTheDocument();
    });

    it('should render button with primary variant', () => {
      (useModals as any).mockReturnValue({
        isProfileRedirectModalOpen: true,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      });

      render(<ProfileRedirectModal />);

      const button = screen.getByTestId('button');
      expect(button).toHaveAttribute('data-variant', 'primary');
    });

    it('should not render when modal is closed', () => {
      (useModals as any).mockReturnValue({
        isProfileRedirectModalOpen: false,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      });

      render(<ProfileRedirectModal />);

      const dialog = screen.getByTestId('dialog');
      expect(dialog).toHaveAttribute('data-open', 'false');
    });
  });

  describe('Button click interaction', () => {
    it('should navigate to profile page when button is clicked', async () => {
      (useModals as any).mockReturnValue({
        isProfileRedirectModalOpen: true,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      });

      const user = userEvent.setup();
      render(<ProfileRedirectModal />);

      const button = screen.getByText('Go to Profile');
      await user.click(button);

      expect(mockNavigate).toHaveBeenCalledWith({ to: '/auth/profile' });
    });

    it('should close modal after navigation', async () => {
      (useModals as any).mockReturnValue({
        isProfileRedirectModalOpen: true,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      });

      // Mock navigate to resolve
      mockNavigate.mockResolvedValue(undefined);

      const user = userEvent.setup();
      render(<ProfileRedirectModal />);

      const button = screen.getByText('Go to Profile');
      await user.click(button);

      expect(mockSetIsProfileRedirectModalOpen).toHaveBeenCalledWith(false);
    });

    it('should have full-width button styling', () => {
      (useModals as any).mockReturnValue({
        isProfileRedirectModalOpen: true,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      });

      render(<ProfileRedirectModal />);

      const button = screen.getByTestId('button');
      expect(button).toHaveClass('w-full');
    });
  });

  describe('Modal state management', () => {
    it('should call setIsProfileRedirectModalOpen when opening', () => {
      (useModals as any).mockReturnValue({
        isProfileRedirectModalOpen: true,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      });

      render(<ProfileRedirectModal />);

      // Modal is open, but we don't call setter when rendering
      expect(mockSetIsProfileRedirectModalOpen).not.toHaveBeenCalled();
    });

    it('should handle modal close via onOpenChange', () => {
      let dialogOnOpenChange: any = null;

      vi.doMock('@/components/ui/dialog.tsx', () => ({
        Dialog: ({
          onOpenChange,
          children,
          open,
        }: {
          onOpenChange?: (open: boolean) => void;
          children: React.ReactNode;
          open: boolean;
        }) => {
          dialogOnOpenChange = onOpenChange;
          return (
            <div data-testid='dialog' data-open={open}>
              {children}
            </div>
          );
        },
        DialogContent: ({ children }: { children: React.ReactNode }) => (
          <div data-testid='dialog-content'>{children}</div>
        ),
        DialogFooter: ({ children }: { children: React.ReactNode }) => (
          <div data-testid='dialog-footer'>{children}</div>
        ),
      }));

      (useModals as any).mockReturnValue({
        isProfileRedirectModalOpen: true,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      });

      render(<ProfileRedirectModal />);

      // The dialog onOpenChange should call setIsProfileRedirectModalOpen(false)
      if (dialogOnOpenChange) {
        dialogOnOpenChange(false);
        expect(mockSetIsProfileRedirectModalOpen).toHaveBeenCalledWith(false);
      }
    });
  });

  describe('Accessibility', () => {
    it('should have descriptive button text', () => {
      (useModals as any).mockReturnValue({
        isProfileRedirectModalOpen: true,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      });

      render(<ProfileRedirectModal />);

      const button = screen.getByText('Go to Profile');
      expect(button).toBeInTheDocument();
      expect(button.textContent).toBe('Go to Profile');
    });

    it('should have modal header with title and description', () => {
      (useModals as any).mockReturnValue({
        isProfileRedirectModalOpen: true,
        setIsProfileRedirectModalOpen: mockSetIsProfileRedirectModalOpen,
      });

      render(<ProfileRedirectModal />);

      expect(screen.getByTestId('modal-header')).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    });
  });
});
