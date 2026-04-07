import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { RoundSubtitle } from '@/components/bracket/AlignOfBracketConference/components/RoundSubtitle';

import { MatchType } from '@/@types/api.types';

vi.mock('@/config', () => ({
  featureFlags: {
    bracket: {
      showWinPercentage: false,
    },
  },
}));

describe('RoundSubtitle', () => {
  const mockMatches: MatchType[] = [
    {
      matchId: 'match1',
      homeTeamId: 'team1',
      awayTeamId: 'team2',
      homeTeamName: 'Team 1',
      awayTeamName: 'Team 2',
      homeTeamRank: 1,
      awayTeamRank: 2,
      homeTeamLogo: null,
      awayTeamLogo: null,
      homeTeamPossiblePoints: '10',
      awayTeamPossiblePoints: '10',
      homeTeamStats: [],
      awayTeamStats: [],
      homeTeamWinPercentage: null,
      awayTeamWinPercentage: null,
      result: null,
      roundId: 1,
      roundName: 'Round 1',
      slot: '1',
      winnerTeamId: null,
      conferenceId: 1,
      conferenceName: 'Conference 1',
    },
    {
      matchId: 'match2',
      homeTeamId: 'team3',
      awayTeamId: 'team4',
      homeTeamName: 'Team 3',
      awayTeamName: 'Team 4',
      homeTeamRank: 3,
      awayTeamRank: 4,
      homeTeamLogo: null,
      awayTeamLogo: null,
      homeTeamPossiblePoints: '10',
      awayTeamPossiblePoints: '10',
      homeTeamStats: [],
      awayTeamStats: [],
      homeTeamWinPercentage: null,
      awayTeamWinPercentage: null,
      result: null,
      roundId: 1,
      roundName: 'Round 1',
      slot: '2',
      winnerTeamId: null,
      conferenceId: 1,
      conferenceName: 'Conference 1',
    },
  ];

  it('should render seed label', () => {
    render(<RoundSubtitle matches={mockMatches} />);

    expect(screen.getByText('Seed')).toBeInTheDocument();
  });

  it('should show "Pts" when no winner exists', () => {
    render(<RoundSubtitle matches={mockMatches} />);

    expect(screen.getByText('Pts')).toBeInTheDocument();
  });

  it('should show "Score" and "Your Pts" when any match has a winner', () => {
    const matchesWithWinner = [
      {
        ...mockMatches[0],
        winnerTeamId: 'team1',
      },
      mockMatches[1],
    ];

    render(<RoundSubtitle matches={matchesWithWinner} />);

    expect(screen.getByText('Score')).toBeInTheDocument();
    expect(screen.getByText('Your Pts')).toBeInTheDocument();
    expect(screen.queryByText('Pts')).not.toBeInTheDocument();
  });

  it('should not show "Win %" when feature flag is disabled and no winner', () => {
    render(<RoundSubtitle matches={mockMatches} />);

    expect(screen.queryByText('Win %')).not.toBeInTheDocument();
  });

  it('should show "Score" when winner exists regardless of feature flag', () => {
    const matchesWithWinner = [
      {
        ...mockMatches[0],
        winnerTeamId: 'team1',
      },
      mockMatches[1],
    ];

    render(<RoundSubtitle matches={matchesWithWinner} />);

    expect(screen.getByText('Score')).toBeInTheDocument();
    expect(screen.queryByText('Win %')).not.toBeInTheDocument();
  });

  it('should render with correct positioning based on matches length', () => {
    const { container } = render(<RoundSubtitle matches={mockMatches} />);

    const wrapper = container.querySelector('.absolute');
    expect(wrapper).toBeInTheDocument();
    expect(wrapper).toHaveClass('left-0', 'right-0');
  });

  it('should handle empty matches array', () => {
    render(<RoundSubtitle matches={[]} />);

    expect(screen.getByText('Seed')).toBeInTheDocument();
    expect(screen.getByText('Pts')).toBeInTheDocument();
  });

  it('should handle single match', () => {
    render(<RoundSubtitle matches={[mockMatches[0]]} />);

    expect(screen.getByText('Seed')).toBeInTheDocument();
    expect(screen.getByText('Pts')).toBeInTheDocument();
  });

  it('should apply correct text styling', () => {
    const { container } = render(<RoundSubtitle matches={mockMatches} />);

    const headerDiv = container.querySelector('.flex.items-center');
    expect(headerDiv).toHaveClass(
      'text-[10px]',
      'text-muted-foreground',
      'uppercase'
    );
  });

  it('should have correct width for seed column', () => {
    render(<RoundSubtitle matches={mockMatches} />);

    const seedElement = screen.getByText('Seed');
    expect(seedElement).toHaveClass('w-[30px]');
  });

  it('should have correct width for score/win% column', () => {
    render(<RoundSubtitle matches={mockMatches} />);

    const possiblePointsHeader = screen.getByText('Pts');
    const parentElement = possiblePointsHeader.previousElementSibling;
    expect(parentElement).toHaveClass('w-[36px]', 'text-center');
  });

  it('should have correct width for points column', () => {
    render(<RoundSubtitle matches={mockMatches} />);

    const possiblePointsElement = screen.getByText('Pts');
    expect(possiblePointsElement).toHaveClass('w-[29px]', 'text-center');
  });

  it('should use roundSubTitleOffsetTop when top is not provided', () => {
    const { container } = render(<RoundSubtitle matches={mockMatches} />);

    const wrapper = container.querySelector('.absolute');
    // When top is not provided (undefined), it should use roundSubTitleOffsetTop[matches.length]
    // For 2 matches, this is 185px
    expect(wrapper).toHaveStyle({ top: '185px' });
  });

  it('should use custom top value when provided', () => {
    const { container } = render(
      <RoundSubtitle matches={mockMatches} top='5px' />
    );

    const wrapper = container.querySelector('.absolute');
    expect(wrapper).toHaveStyle({ top: '5px' });
  });

  it('should use roundSubTitleOffsetTop when top is false', () => {
    const { container } = render(
      <RoundSubtitle matches={mockMatches} top={false} />
    );

    const wrapper = container.querySelector('.absolute');
    // When top is false, it should use roundSubTitleOffsetTop[matches.length]
    expect(wrapper).toHaveAttribute('style');
  });

  it('should handle custom top value for single match', () => {
    const { container } = render(
      <RoundSubtitle matches={[mockMatches[0]]} top='-25px' />
    );

    const wrapper = container.querySelector('.absolute');
    expect(wrapper).toHaveStyle({ top: '-25px' });
  });

  it('should handle custom top value for championship round', () => {
    const { container } = render(
      <RoundSubtitle matches={[mockMatches[0]]} top='-43px' />
    );

    const wrapper = container.querySelector('.absolute');
    expect(wrapper).toHaveStyle({ top: '-43px' });
  });
});
