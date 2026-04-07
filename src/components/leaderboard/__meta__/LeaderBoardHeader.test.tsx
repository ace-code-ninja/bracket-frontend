import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { LeaderBoardHeader } from '@/components/leaderboard/LeaderBoardHeader';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        'leaderboard.rank': 'Rank',
        'leaderboard.user': 'User',
        'leaderboard.pts': 'Pts',
        'leaderboard.FRPoints': 'First Round',
        'leaderboard.SRPoints': 'Second Round',
        'leaderboard.S16Points': 'Sweet 16',
        'leaderboard.EEPoints': 'Elite Eight',
        'leaderboard.FFPoints': 'Final Four',
        'leaderboard.CHPoints': 'Championship',
      };
      return translations[key] || key;
    },
  }),
}));

vi.mock('@/config', () => ({
  featureFlags: {
    leaderboard: {
      enablePointsPerRound: false,
    },
  },
}));

describe('LeaderBoardHeader', () => {
  it('should render basic headers when feature flag is disabled', () => {
    render(<LeaderBoardHeader />);

    expect(screen.getByText('Rank')).toBeInTheDocument();
    expect(screen.getByText('User')).toBeInTheDocument();
    expect(screen.getByText('Pts')).toBeInTheDocument();
  });

  it('should not show round points when feature flag is disabled', () => {
    render(<LeaderBoardHeader />);

    expect(screen.queryByText('First Round')).not.toBeInTheDocument();
    expect(screen.queryByText('Second Round')).not.toBeInTheDocument();
    expect(screen.queryByText('Sweet 16')).not.toBeInTheDocument();
    expect(screen.queryByText('Elite Eight')).not.toBeInTheDocument();
    expect(screen.queryByText('Final Four')).not.toBeInTheDocument();
    expect(screen.queryByText('Championship')).not.toBeInTheDocument();
  });

  it('should apply correct grid layout when feature flag is disabled', () => {
    const { container } = render(<LeaderBoardHeader />);

    const gridElement = container.querySelector('.grid');
    expect(gridElement).toHaveStyle({
      gridTemplateColumns: '1fr 9fr 1fr',
    });
  });

  it('should have correct styling classes', () => {
    const { container } = render(<LeaderBoardHeader />);

    const gridElement = container.querySelector('.grid');
    expect(gridElement).toHaveClass(
      'h-16',
      'grid',
      'items-center',
      'gap-1',
      'px-1',
      'text-xs',
      'font-semibold',
      'uppercase',
      'border-b-2',
      'border-primary'
    );
  });

  it('should center align rank column', () => {
    const { container } = render(<LeaderBoardHeader />);

    const rankDiv = container.querySelector('.flex.justify-center');
    expect(rankDiv).toBeInTheDocument();
    expect(rankDiv).toHaveTextContent('Rank');
  });

  it('should left pad user column', () => {
    render(<LeaderBoardHeader />);

    const userElement = screen.getByText('User');
    expect(userElement).toHaveClass('pl-2');
  });

  it('should center align pts column', () => {
    const { container } = render(<LeaderBoardHeader />);

    const flexDivs = container.querySelectorAll('.flex.justify-center');
    const ptsDiv = Array.from(flexDivs).find((div) =>
      div.textContent?.includes('Pts')
    );
    expect(ptsDiv).toBeInTheDocument();
  });

  it('should not render round points grid when feature flag is disabled', () => {
    const { container } = render(<LeaderBoardHeader />);

    const roundsGrid = container.querySelector('.grid.grid-cols-6');
    expect(roundsGrid).not.toBeInTheDocument();
  });

  it('should use translation keys correctly', () => {
    render(<LeaderBoardHeader />);

    expect(screen.getByText('Rank')).toBeInTheDocument();
    expect(screen.getByText('User')).toBeInTheDocument();
    expect(screen.getByText('Pts')).toBeInTheDocument();
  });
});
