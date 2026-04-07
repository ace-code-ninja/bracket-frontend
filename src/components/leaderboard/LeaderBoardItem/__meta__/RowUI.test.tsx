import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useFriendsLeague } from '@/hooks/useFriendsLeague';
import { useJWT } from '@/hooks/useJWT.hook';
import { useLeaderboardNameConfig } from '@/hooks/useLeaderboardNameConfig';

import { RowUI } from '../RowUI';

// Mock config
vi.mock('@/config', () => ({
  featureFlags: {
    leaderboard: {
      enablePointsPerRound: true,
    },
  },
}));

// Mock hooks
vi.mock('@/hooks/useFriendsLeague', () => ({
  useFriendsLeague: vi.fn(() => ({
    isRemovePlayerMode: false,
  })),
}));

vi.mock('@/hooks/useJWT.hook', () => ({
  useJWT: vi.fn(() => ({
    userId: null,
  })),
}));

vi.mock('@/hooks/useLeaderboardNameConfig', () => ({
  useLeaderboardNameConfig: vi.fn(() => ({
    useRealNamesForCustomer: false,
  })),
}));

// Mock RemoveUserButton
vi.mock('@/components/FriendsLeagues/LeaderBoard/RemoveUserButton', () => ({
  RemoveUserButton: ({
    userId,
    username,
  }: {
    userId: string;
    username: string;
  }) => (
    <button data-testid='remove-user-button'>
      Remove {username} ({userId})
    </button>
  ),
}));

describe('RowUI', () => {
  const mockLeaderboardItem = {
    userId: 'user-123',
    username: 'TestUser',
    points: 100,
    rank: 1,
    FRPoints: 10,
    SRPoints: 15,
    S16Points: 20,
    EEPoints: 25,
    FFPoints: 20,
    CHPoints: 10,
    answer: 50,
    index: 0,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useFriendsLeague).mockReturnValue({
      isRemovePlayerMode: false,
    } as any);
    vi.mocked(useJWT).mockReturnValue({
      userId: null,
    } as any);
    vi.mocked(useLeaderboardNameConfig).mockReturnValue({
      useRealNamesForCustomer: false,
    } as any);
  });

  describe('Basic rendering', () => {
    it('should render leaderboard item with all data', () => {
      render(<RowUI {...mockLeaderboardItem} />);

      expect(screen.getByText('TestUser')).toBeInTheDocument();
      expect(screen.getByText('1')).toBeInTheDocument();
      expect(screen.getByText('100')).toBeInTheDocument();
    });

    it('should render formatted real name when config enables it', () => {
      vi.mocked(useLeaderboardNameConfig).mockReturnValue({
        useRealNamesForCustomer: true,
      } as any);

      render(
        <RowUI
          {...mockLeaderboardItem}
          firstName='John'
          lastName='Doe'
          username='SomeUsername'
        />
      );

      expect(screen.getByText('John D.')).toBeInTheDocument();
      expect(screen.queryByText('SomeUsername')).not.toBeInTheDocument();
    });

    it('should fallback to username when config enables real names but name fields are missing', () => {
      vi.mocked(useLeaderboardNameConfig).mockReturnValue({
        useRealNamesForCustomer: true,
      } as any);

      render(
        <RowUI
          {...mockLeaderboardItem}
          firstName={null}
          lastName={null}
          username='FallbackUser'
        />
      );

      expect(screen.getByText('FallbackUser')).toBeInTheDocument();
    });

    it('should render all round points', () => {
      render(<RowUI {...mockLeaderboardItem} />);

      const tens = screen.getAllByText('10'); // FRPoints and CHPoints
      expect(tens.length).toBe(2);
      expect(screen.getByText('15')).toBeInTheDocument(); // SRPoints
      const twenties = screen.getAllByText('20'); // S16Points & FFPoints
      expect(twenties.length).toBe(2);
      expect(screen.getByText('25')).toBeInTheDocument(); // EEPoints
    });

    it('should display "--" for null round points', () => {
      render(
        <RowUI
          {...mockLeaderboardItem}
          FRPoints={null as any}
          SRPoints={null as any}
          S16Points={null as any}
        />
      );

      const dashes = screen.getAllByText('--');
      expect(dashes.length).toBeGreaterThanOrEqual(3);
    });

    it('should have text-center class on round points grid', () => {
      const { container } = render(<RowUI {...mockLeaderboardItem} />);

      const gridDiv = container.querySelector('.grid.grid-cols-6');
      expect(gridDiv).toHaveClass('text-center');
    });

    it('should apply correct grid layout', () => {
      const { container } = render(<RowUI {...mockLeaderboardItem} />);

      const gridDiv = container.querySelector('.grid.w-full');
      expect(gridDiv).toHaveAttribute(
        'style',
        expect.stringContaining('1fr 3fr 6fr 1fr')
      );
    });
  });

  describe('Alternating row colors', () => {
    it('should apply bg-leaderboard-row for even index', () => {
      const { container } = render(
        <RowUI {...mockLeaderboardItem} index={0} />
      );

      const rowDiv = container.querySelector('.bg-leaderboard-row');
      expect(rowDiv).toBeInTheDocument();
    });

    it('should apply bg-leaderboard-row/90 for odd index', () => {
      const { container } = render(
        <RowUI {...mockLeaderboardItem} index={1} />
      );

      const rowDiv = container.querySelector('.bg-leaderboard-row\\/90');
      expect(rowDiv).toBeInTheDocument();
    });
  });

  describe('Current user highlighting', () => {
    it('should highlight current user row', () => {
      vi.mocked(useJWT).mockReturnValue({
        userId: 'user-123',
      } as any);

      const { container } = render(<RowUI {...mockLeaderboardItem} />);

      const rowDiv = container.querySelector('.bg-leaderboard-userRow');
      expect(rowDiv).toBeInTheDocument();
      expect(rowDiv).toHaveClass('text-leaderboard-userRowText');
    });

    it('should not apply text-select class to points for current user', () => {
      vi.mocked(useJWT).mockReturnValue({
        userId: 'user-123',
      } as any);

      const { container } = render(<RowUI {...mockLeaderboardItem} />);

      const pointsSpan = container.querySelector('.font-bold');
      expect(pointsSpan).not.toHaveClass('text-select');
      expect(pointsSpan).toHaveClass('text-center');
    });

    it('should render points with base styling for other users', () => {
      vi.mocked(useJWT).mockReturnValue({
        userId: 'different-user',
      } as any);

      const { container } = render(<RowUI {...mockLeaderboardItem} />);

      const pointsSpan = container.querySelector('.font-bold');
      expect(pointsSpan).toHaveClass('text-center');
    });
  });

  describe('Remove player mode', () => {
    it('should show RemoveUserButton when in remove player mode', () => {
      vi.mocked(useFriendsLeague).mockReturnValue({
        isRemovePlayerMode: true,
      } as any);

      render(<RowUI {...mockLeaderboardItem} />);

      expect(screen.getByTestId('remove-user-button')).toBeInTheDocument();
      expect(screen.getByText(/Remove TestUser/)).toBeInTheDocument();
      expect(screen.queryByText('1')).not.toBeInTheDocument(); // rank should not be shown
    });

    it('should show rank when not in remove player mode', () => {
      vi.mocked(useFriendsLeague).mockReturnValue({
        isRemovePlayerMode: false,
      } as any);

      render(<RowUI {...mockLeaderboardItem} />);

      expect(
        screen.queryByTestId('remove-user-button')
      ).not.toBeInTheDocument();
      expect(screen.getByText('1')).toBeInTheDocument();
    });
  });

  describe('Different data values', () => {
    it('should handle string rank', () => {
      render(<RowUI {...mockLeaderboardItem} rank='1st' />);

      expect(screen.getByText('1st')).toBeInTheDocument();
    });

    it('should handle long usernames', () => {
      render(
        <RowUI
          {...mockLeaderboardItem}
          username='VeryLongUsernameForTesting123'
        />
      );

      expect(
        screen.getByText('VeryLongUsernameForTesting123')
      ).toBeInTheDocument();
    });

    it('should handle zero points', () => {
      render(
        <RowUI
          {...mockLeaderboardItem}
          points={0}
          FRPoints={0}
          SRPoints={0}
          S16Points={0}
          EEPoints={0}
          FFPoints={0}
          CHPoints={0}
        />
      );

      const zeros = screen.getAllByText('0');
      expect(zeros.length).toBeGreaterThan(0);
    });
  });
});
