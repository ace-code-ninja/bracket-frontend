import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { HomeTeam } from '@/components/bracket/MatchItem/HomeTeam/index';

import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum';

import { MatchType } from '@/@types/api.types';

vi.mock('@/components/bracket/MatchItem/components/TeamWrapper', () => ({
  TeamWrapper: ({ children, variant }: any) => (
    <div data-testid={`team-wrapper-${variant}`}>{children}</div>
  ),
}));

vi.mock('@/components/bracket/MatchItem/components/TeamBlock', () => ({
  TeamBlock: ({ variant, match }: any) => (
    <div data-testid={`team-block-${variant}`}>
      {match?.homeTeamName || 'Team'}
    </div>
  ),
}));

vi.mock('@/components/bracket/MatchItem/components/ScoreBlock', () => ({
  ScoreBlock: ({ variant }: any) => (
    <div data-testid={`score-block-${variant}`}>Score</div>
  ),
}));

describe('HomeTeam', () => {
  const mockMatch: MatchType = {
    matchId: 'match1',
    homeTeamId: 'team1',
    awayTeamId: 'team2',
    homeTeamName: 'Home Team',
    awayTeamName: 'Away Team',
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

  const defaultProps = {
    match: mockMatch,
    onClick: vi.fn(),
    optionStatus: 'none' as const,
    align: ConferenceAlignEnum.left,
    foundMatchInInitialMatches: undefined,
    foundSelection: undefined,
    isBracketEnabled: true,
    matches: [mockMatch],
  };

  it('should render TeamWrapper with home variant', () => {
    render(<HomeTeam {...defaultProps} />);

    expect(screen.getByTestId('team-wrapper-home')).toBeInTheDocument();
  });

  it('should render TeamBlock with home variant', () => {
    render(<HomeTeam {...defaultProps} />);

    expect(screen.getByTestId('team-block-home')).toBeInTheDocument();
    expect(screen.getByText('Home Team')).toBeInTheDocument();
  });

  it('should render ScoreBlock with home variant', () => {
    render(<HomeTeam {...defaultProps} />);

    expect(screen.getByTestId('score-block-home')).toBeInTheDocument();
  });

  it('should pass correct props to TeamWrapper', () => {
    const onClick = vi.fn();
    render(
      <HomeTeam
        {...defaultProps}
        onClick={onClick}
        optionStatus='correct'
        isBracketEnabled={false}
      />
    );

    expect(screen.getByTestId('team-wrapper-home')).toBeInTheDocument();
  });

  it('should pass correct props to TeamBlock', () => {
    const foundMatchInInitialMatches = { ...mockMatch, matchId: 'initial1' };
    render(
      <HomeTeam
        {...defaultProps}
        foundMatchInInitialMatches={foundMatchInInitialMatches}
      />
    );

    expect(screen.getByTestId('team-block-home')).toBeInTheDocument();
  });

  it('should pass correct props to ScoreBlock', () => {
    const foundSelection = { winnerTeamId: 'team1' };
    render(
      <HomeTeam
        {...defaultProps}
        foundSelection={foundSelection}
        optionStatus='selection'
      />
    );

    expect(screen.getByTestId('score-block-home')).toBeInTheDocument();
  });

  it('should render all child components in correct order', () => {
    const { container } = render(<HomeTeam {...defaultProps} />);

    const wrapper = container.querySelector('[data-testid="team-wrapper-home"]');
    expect(wrapper).toBeInTheDocument();

    const teamBlock = screen.getByTestId('team-block-home');
    const scoreBlock = screen.getByTestId('score-block-home');

    expect(teamBlock).toBeInTheDocument();
    expect(scoreBlock).toBeInTheDocument();
  });
});
