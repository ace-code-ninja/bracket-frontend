import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { MatchItem, TeamProps } from '@/components/bracket/MatchItem/index';

import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum';

import { MatchType } from '@/@types/api.types';

// Mock dependencies
vi.mock('@/hooks/useSettings.hook.ts', () => ({
  useSettings: () => ({
    isMobile: false,
  }),
}));

vi.mock('@/store/redux/hooks/useMatchesStore.hook.ts', () => ({
  useMatchesStore: () => ({
    selections: [],
    setSelection: vi.fn(),
    initialMatches: [],
    isBracketEnabled: true,
  }),
}));

vi.mock('@/utils/bracket.util.ts', () => ({
  getOptionStatusByTeamId: vi.fn(() => 'none'),
  matchItemEvery2nMb: { 1: '4px' },
  matchItemEvery2nMt: { 1: '4px' },
  matchItemMb: { 1: '8px' },
  matchItemMt: { 1: '8px' },
}));

vi.mock('@/components/bracket/MatchItem/HomeTeam/index.tsx', () => ({
  HomeTeam: ({ onClick, optionStatus }: TeamProps) => (
    <div data-testid='home-team' onClick={onClick}>
      Home Team - {optionStatus}
    </div>
  ),
}));

vi.mock('@/components/bracket/MatchItem/AwayTeam/index.tsx', () => ({
  AwayTeam: ({ onClick, optionStatus }: TeamProps) => (
    <div data-testid='away-team' onClick={onClick}>
      Away Team - {optionStatus}
    </div>
  ),
}));

vi.mock('@/config/env.ts', () => ({
  env: {
    DEBUG_MODE: false,
  },
}));

describe('MatchItem', () => {
  const mockMatch: MatchType = {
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
  };

  it('should render match item with home and away teams', () => {
    render(
      <MatchItem match={mockMatch} size={1} align={ConferenceAlignEnum.left} />
    );

    expect(screen.getByTestId('home-team')).toBeInTheDocument();
    expect(screen.getByTestId('away-team')).toBeInTheDocument();
    expect(screen.getByText('Home Team - none')).toBeInTheDocument();
    expect(screen.getByText('Away Team - none')).toBeInTheDocument();
  });

  it('should render the match container with expected base classes', () => {
    render(
      <MatchItem
        match={mockMatch}
        size={1}
        align={ConferenceAlignEnum.center}
      />
    );

    const homeTeam = screen.getByTestId('home-team');
    const matchContainer = homeTeam.parentElement?.parentElement;

    expect(matchContainer).toBeTruthy();
    expect(matchContainer).toHaveClass('flex');
    expect(matchContainer).toHaveClass('items-center');
    expect(matchContainer).toHaveClass('bg-connector');
  });

  it('should apply correct margins for even index', () => {
    render(
      <MatchItem
        match={mockMatch}
        size={1}
        align={ConferenceAlignEnum.left}
        index={1} // Even index (2nd element)
      />
    );

    const matchContainer = screen
      .getByTestId('home-team')
      .closest('.flex.items-center');
    expect(matchContainer).toHaveStyle({
      marginTop: '4px',
      marginBottom: '4px',
    });
  });

  it('should apply correct margins for odd index', () => {
    render(
      <MatchItem
        match={mockMatch}
        size={1}
        align={ConferenceAlignEnum.left}
        index={0} // Odd index (1st element)
      />
    );

    const matchContainer = screen
      .getByTestId('home-team')
      .closest('.flex.items-center');
    expect(matchContainer).toHaveStyle({
      marginTop: '8px',
      marginBottom: '8px',
    });
  });

  it('should not apply margins for final conference on desktop', () => {
    render(
      <MatchItem
        match={mockMatch}
        size={1}
        align={ConferenceAlignEnum.center}
      />
    );

    const matchContainer = screen
      .getByTestId('home-team')
      .closest('.flex.items-center');
    expect(matchContainer).toHaveStyle({
      marginTop: '0',
      marginBottom: '0',
    });
  });
});
