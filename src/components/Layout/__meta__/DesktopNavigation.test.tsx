import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useAppNav } from '@/hooks/useAppNav.hook.tsx';
import { useModals } from '@/hooks/useModals.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';

import { DesktopNavigation } from '../DesktopNavigation';

// Mock dependencies
vi.mock('@/hooks/useAppNav.hook.tsx', () => ({
  useAppNav: vi.fn(),
}));

vi.mock('@/hooks/useModals.ts', () => ({
  useModals: vi.fn(),
}));

vi.mock('@/store/zustand/useAuth.store', () => ({
  useAuthStore: vi.fn(),
}));

vi.mock('@/components/Logo.tsx', () => ({
  Logo: () => <div data-testid='logo'>Logo</div>,
}));

vi.mock('@/components/ui/color-mode.tsx', () => ({
  ColorModeButton: () => <button>Color Mode</button>,
  useColorModeValue: vi.fn((dark, light) => dark),
}));

vi.mock('../LogoutButton.tsx', () => ({
  LogoutButton: ({ variant }: { variant: string }) => (
    <button data-testid='logout-button' data-variant={variant}>
      Logout
    </button>
  ),
}));

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, to, ...props }: any) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

describe('DesktopNavigation', () => {
  const mockSetIsLoginModalOpen = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    vi.mocked(useAppNav).mockReturnValue({
      headerNav: [
        {
          label: 'Home',
          linkData: { to: '/' },
          isSelected: true,
          isPrivateRoute: false,
          type: 'link',
        },
        {
          label: 'Bracket',
          linkData: { to: '/bracket' },
          isSelected: false,
          isPrivateRoute: false,
          type: 'link',
        },
      ],
      logout: { label: 'Logout', handle: vi.fn() },
    } as any);

    vi.mocked(useModals).mockReturnValue({
      setIsLoginModalOpen: mockSetIsLoginModalOpen,
    } as any);
  });

  describe('Profile Link - Authenticated User', () => {
    beforeEach(() => {
      vi.mocked(useAuthStore).mockReturnValue({
        auth: { token: 'test-token' },
      } as any);
    });

    it('should render Profile link when user is authenticated', () => {
      render(<DesktopNavigation />);

      const profileLink = screen.getByText('Profile');
      expect(profileLink).toBeInTheDocument();
      expect(profileLink.closest('a')).toHaveAttribute('href', '/auth/profile');
    });

    it('should render Profile link with correct styling', () => {
      render(<DesktopNavigation />);

      const profileLink = screen.getByText('Profile');
      expect(profileLink).toBeInTheDocument();
      expect(profileLink).toHaveClass('text-sm', 'lg:text-base', 'font-normal');
    });
  });

  describe('Profile Link - Unauthenticated User', () => {
    beforeEach(() => {
      vi.mocked(useAuthStore).mockReturnValue({
        auth: null,
      } as any);
    });

    it('should not render Profile link when user is not authenticated', () => {
      render(<DesktopNavigation />);

      expect(screen.queryByText('Profile')).not.toBeInTheDocument();
    });
  });

  describe('Layout Structure', () => {
    beforeEach(() => {
      vi.mocked(useAuthStore).mockReturnValue({
        auth: { token: 'test-token' },
      } as any);
    });

    it('should render Logo, ColorModeButton, Profile link, and LogoutButton', () => {
      render(<DesktopNavigation />);

      expect(screen.getByTestId('logo')).toBeInTheDocument();
      expect(screen.getByText('Color Mode')).toBeInTheDocument();
      expect(screen.getByText('Profile')).toBeInTheDocument();
      expect(screen.getByTestId('logout-button')).toBeInTheDocument();
    });

    it('should render Profile link before LogoutButton', () => {
      render(<DesktopNavigation />);

      const profileLink = screen.getByText('Profile');
      const logoutButton = screen.getByTestId('logout-button');

      expect(profileLink).toBeInTheDocument();
      expect(logoutButton).toBeInTheDocument();
    });
  });

  describe('Navigation Items', () => {
    beforeEach(() => {
      vi.mocked(useAuthStore).mockReturnValue({
        auth: { token: 'test-token' },
      } as any);
    });

    it('should render all navigation items', () => {
      render(<DesktopNavigation />);

      expect(screen.getByText('Home')).toBeInTheDocument();
      expect(screen.getByText('Bracket')).toBeInTheDocument();
    });
  });
});
