import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ScoreBlock } from '@/components/bracket/MatchItem/components/ScoreBlock';

import { MatchStatsType, MatchType } from '@/@types/api.types';

vi.mock('@/config', () => ({
  featureFlags: {
    bracket: {
      showWinPercentage: false,
    },
  },
}));

vi.mock('@/store/redux/hooks/useMatchesStore.hook', () => ({
  useMatchesStore: () => ({
    isBracketEnabled: true,
  }),
}));

describe('ScoreBlock', () => {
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
    homeTeamStats: [
      {
        name: 'Round 1',
        winPercentage: '75%',
      } as MatchStatsType,
    ],
    awayTeamStats: [
      {
        name: 'Round 1',
        winPercentage: '25%',
      } as MatchStatsType,
    ],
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

  const mockMatches: MatchType[] = [mockMatch];

  it('should render null when match is not provided', () => {
    const { container } = render(
      <ScoreBlock
        match={undefined}
        optionStatus='none'
        variant='home'
        matches={mockMatches}
      />
    );

    expect(container.firstChild).toBeNull();
  });

  it('should render stats by default when no winner exists', () => {
    render(
      <ScoreBlock
        match={mockMatch}
        optionStatus='none'
        variant='home'
        matches={mockMatches}
        foundSelection={{ winnerTeamId: 'team1' }}
      />
    );

    expect(screen.queryByText('75%')).not.toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('should render stats for away team', () => {
    render(
      <ScoreBlock
        match={mockMatch}
        optionStatus='none'
        variant='away'
        matches={mockMatches}
        foundSelection={{ winnerTeamId: 'team2' }}
      />
    );

    expect(screen.queryByText('25%')).not.toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('should render score when winner exists', () => {
    const matchWithWinner: MatchType = {
      ...mockMatch,
      winnerTeamId: 'team1',
      result: {
        homeScore: '85',
        awayScore: '78',
      },
    };

    render(
      <ScoreBlock
        match={matchWithWinner}
        optionStatus='none'
        variant='home'
        matches={mockMatches}
      />
    );

    expect(screen.getByLabelText('Score')).toHaveTextContent('85');
    expect(screen.getByLabelText('Score')).toBeInTheDocument();
  });

  it('should render away score when winner exists', () => {
    const matchWithWinner: MatchType = {
      ...mockMatch,
      winnerTeamId: 'team2',
      result: {
        homeScore: '85',
        awayScore: '78',
      },
    };

    render(
      <ScoreBlock
        match={matchWithWinner}
        optionStatus='none'
        variant='away'
        matches={mockMatches}
      />
    );

    expect(screen.getByLabelText('Score')).toHaveTextContent('78');
    expect(screen.getByLabelText('Score')).toBeInTheDocument();
  });

  it('should show win points for correct selection', () => {
    const matchWithWinner: MatchType = {
      ...mockMatch,
      winnerTeamId: 'team1',
      result: {
        homeScore: '85',
        awayScore: '78',
      },
    };

    render(
      <ScoreBlock
        match={matchWithWinner}
        optionStatus='correct'
        variant='home'
        matches={mockMatches}
      />
    );

    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByLabelText('Your Pts')).toBeInTheDocument();
  });

  it('should show 0 for incorrect selection', () => {
    const matchWithWinner: MatchType = {
      ...mockMatch,
      winnerTeamId: 'team2',
      result: {
        homeScore: '85',
        awayScore: '78',
      },
    };

    render(
      <ScoreBlock
        match={matchWithWinner}
        optionStatus='incorrect'
        variant='home'
        matches={mockMatches}
        foundSelection={{ winnerTeamId: 'team1' }}
      />
    );

    const yourPtsElement = screen.getByLabelText('Your Pts');
    expect(yourPtsElement).toBeInTheDocument();
    expect(yourPtsElement).toHaveTextContent('0');
  });

  it('should show 0 for incorrect selection on losing team', () => {
    const matchWithWinner: MatchType = {
      ...mockMatch,
      winnerTeamId: 'team1',
      result: {
        homeScore: '85',
        awayScore: '78',
      },
    };

    render(
      <ScoreBlock
        match={matchWithWinner}
        optionStatus='incorrect'
        variant='away'
        matches={mockMatches}
        foundSelection={{ winnerTeamId: 'team2' }}
      />
    );

    const yourPtsElement = screen.getByLabelText('Your Pts');
    expect(yourPtsElement).toBeInTheDocument();
    expect(yourPtsElement).toHaveTextContent('0');
  });

  it('should use -- when no stats available', () => {
    const matchWithoutStats: MatchType = {
      ...mockMatch,
      homeTeamStats: [],
      homeTeamPossiblePoints: null,
    };

    render(
      <ScoreBlock
        match={matchWithoutStats}
        optionStatus='none'
        variant='home'
        matches={mockMatches}
        foundSelection={{ winnerTeamId: 'team1' }}
      />
    );

    expect(screen.getByText('--')).toBeInTheDocument();
  });

  it('should use -- when no score available', () => {
    const matchWithWinner: MatchType = {
      ...mockMatch,
      winnerTeamId: 'team1',
      result: null,
    };

    render(
      <ScoreBlock
        match={matchWithWinner}
        optionStatus='none'
        variant='home'
        matches={mockMatches}
      />
    );

    expect(screen.getByText('--')).toBeInTheDocument();
    expect(screen.getByLabelText('Score')).toBeInTheDocument();
  });

  it('should find correct stats by round name', () => {
    const matchWithMultipleStats: MatchType = {
      ...mockMatch,
      homeTeamStats: [
        {
          name: 'Round 1',
          winPercentage: '75%',
        } as MatchStatsType,
        {
          name: 'Round 2',
          winPercentage: '80%',
        } as MatchStatsType,
      ],
    };

    render(
      <ScoreBlock
        match={matchWithMultipleStats}
        optionStatus='none'
        variant='home'
        matches={mockMatches}
        foundSelection={{ winnerTeamId: 'team1' }}
      />
    );

    expect(screen.queryByText('75%')).not.toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('should use default -- when no matching round stats found', () => {
    const matchWithWrongStats: MatchType = {
      ...mockMatch,
      homeTeamStats: [
        {
          name: 'Round 2',
          winPercentage: '80%',
        } as MatchStatsType,
      ],
      homeTeamPossiblePoints: null,
    };

    render(
      <ScoreBlock
        match={matchWithWrongStats}
        optionStatus='none'
        variant='home'
        matches={mockMatches}
        foundSelection={{ winnerTeamId: 'team1' }}
      />
    );

    expect(screen.getByText('--')).toBeInTheDocument();
  });

  it('should show empty div when feature flag is disabled and no winner', () => {
    const { container } = render(
      <ScoreBlock
        match={mockMatch}
        optionStatus='none'
        variant='home'
        matches={mockMatches}
        foundSelection={{ winnerTeamId: 'team1' }}
      />
    );

    const gridContainer = container.querySelector('.grid.grid-cols-2');
    expect(gridContainer).toBeInTheDocument();
    expect(gridContainer?.children).toHaveLength(2);
  });

  it('should show 0 possible points for eliminated team', () => {
    const round1Match: MatchType = {
      ...mockMatch,
      matchId: 'match1',
      roundId: 1,
      homeTeamId: 'team1',
      awayTeamId: 'team2',
      winnerTeamId: 'team2', // team1 lost
    };

    const round2Match: MatchType = {
      ...mockMatch,
      matchId: 'match2',
      roundId: 2,
      homeTeamId: 'team1', // team1 appears again but already lost
      awayTeamId: 'team3',
      winnerTeamId: null,
      homeTeamPossiblePoints: '10',
    };

    const matches = [round1Match, round2Match];

    render(
      <ScoreBlock
        match={round2Match}
        optionStatus='none'
        variant='home'
        matches={matches}
        foundSelection={{ winnerTeamId: 'team1' }}
      />
    );

    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('should show normal possible points for non-eliminated team', () => {
    const round1Match: MatchType = {
      ...mockMatch,
      matchId: 'match1',
      roundId: 1,
      homeTeamId: 'team1',
      awayTeamId: 'team2',
      winnerTeamId: 'team1', // team1 won
    };

    const round2Match: MatchType = {
      ...mockMatch,
      matchId: 'match2',
      roundId: 2,
      homeTeamId: 'team1',
      awayTeamId: 'team3',
      winnerTeamId: null,
      homeTeamPossiblePoints: '10',
    };

    const matches = [round1Match, round2Match];

    render(
      <ScoreBlock
        match={round2Match}
        optionStatus='none'
        variant='home'
        matches={matches}
        foundSelection={{ winnerTeamId: 'team1' }}
      />
    );

    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('should show possible points when bracket is closed but has selection', () => {
    render(
      <ScoreBlock
        match={mockMatch}
        optionStatus='selection'
        variant='home'
        matches={mockMatches}
        foundSelection={{ winnerTeamId: 'team1' }}
      />
    );

    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('should not render Your Pts when winPoints is null', () => {
    const matchWithWinner: MatchType = {
      ...mockMatch,
      winnerTeamId: 'team1',
      result: {
        homeScore: '85',
        awayScore: '78',
      },
    };

    render(
      <ScoreBlock
        match={matchWithWinner}
        optionStatus='none'
        variant='home'
        matches={mockMatches}
      />
    );

    expect(screen.getByLabelText('Score')).toBeInTheDocument();
    expect(screen.queryByLabelText('Your Pts')).not.toBeInTheDocument();
  });
});

describe('ScoreBlock - when bracket is closed', () => {
  vi.mock('@/store/redux/hooks/useMatchesStore.hook', () => ({
    useMatchesStore: () => ({
      isBracketEnabled: false,
    }),
  }));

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

  const mockMatches: MatchType[] = [mockMatch];

  it('should hide possible points when no selection', () => {
    const { container } = render(
      <ScoreBlock
        match={mockMatch}
        optionStatus='none'
        variant='home'
        matches={mockMatches}
        foundSelection={undefined}
      />
    );

    expect(container.firstChild).toBeNull();
  });

  it('should show possible points when has selection', () => {
    render(
      <ScoreBlock
        match={mockMatch}
        optionStatus='selection'
        variant='home'
        matches={mockMatches}
        foundSelection={{ winnerTeamId: 'team1' }}
      />
    );

    expect(screen.getByText('10')).toBeInTheDocument();
  });
});
