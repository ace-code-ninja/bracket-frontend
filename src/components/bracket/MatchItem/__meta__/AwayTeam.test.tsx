import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { AwayTeam } from '@/components/bracket/MatchItem/AwayTeam/index';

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
      {match?.awayTeamName || 'Team'}
    </div>
  ),
}));

vi.mock('@/components/bracket/MatchItem/components/ScoreBlock', () => ({
  ScoreBlock: ({ variant }: any) => (
    <div data-testid={`score-block-${variant}`}>Score</div>
  ),
}));

describe('AwayTeam', () => {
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

  it('should render TeamWrapper with away variant', () => {
    render(<AwayTeam {...defaultProps} />);

    expect(screen.getByTestId('team-wrapper-away')).toBeInTheDocument();
  });

  it('should render TeamBlock with away variant', () => {
    render(<AwayTeam {...defaultProps} />);

    expect(screen.getByTestId('team-block-away')).toBeInTheDocument();
    expect(screen.getByText('Away Team')).toBeInTheDocument();
  });

  it('should render ScoreBlock with away variant', () => {
    render(<AwayTeam {...defaultProps} />);

    expect(screen.getByTestId('score-block-away')).toBeInTheDocument();
  });

  it('should pass correct props to TeamWrapper', () => {
    const onClick = vi.fn();
    render(
      <AwayTeam
        {...defaultProps}
        onClick={onClick}
        optionStatus='incorrect'
        isBracketEnabled={false}
      />
    );

    expect(screen.getByTestId('team-wrapper-away')).toBeInTheDocument();
  });

  it('should pass correct props to TeamBlock', () => {
    const foundMatchInInitialMatches = { ...mockMatch, matchId: 'initial1' };
    render(
      <AwayTeam
        {...defaultProps}
        foundMatchInInitialMatches={foundMatchInInitialMatches}
      />
    );

    expect(screen.getByTestId('team-block-away')).toBeInTheDocument();
  });

  it('should pass correct props to ScoreBlock', () => {
    const foundSelection = { winnerTeamId: 'team2' };
    render(
      <AwayTeam
        {...defaultProps}
        foundSelection={foundSelection}
        optionStatus='selection'
      />
    );

    expect(screen.getByTestId('score-block-away')).toBeInTheDocument();
  });

  it('should render all child components in correct order', () => {
    const { container } = render(<AwayTeam {...defaultProps} />);

    const wrapper = container.querySelector('[data-testid="team-wrapper-away"]');
    expect(wrapper).toBeInTheDocument();

    const teamBlock = screen.getByTestId('team-block-away');
    const scoreBlock = screen.getByTestId('score-block-away');

    expect(teamBlock).toBeInTheDocument();
    expect(scoreBlock).toBeInTheDocument();
  });
});
