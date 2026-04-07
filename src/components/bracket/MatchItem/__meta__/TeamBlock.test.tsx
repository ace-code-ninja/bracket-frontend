import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { MatchType } from '@/@types/api.types';

import { TeamBlock } from '../components/TeamBlock';

// Mock the utilities
vi.mock('@/lib/utils', () => ({
  cn: (...classes: any[]) => classes.filter(Boolean).join(' '),
}));

vi.mock('@/utils/common.util.ts', () => ({
  isExist: (value: any) =>
    value !== null && value !== undefined && value !== '',
}));

describe('TeamBlock', () => {
  const mockMatch: MatchType = {
    matchId: 'match-1',
    homeTeamId: 'team-1',
    homeTeamName: 'Home Team',
    homeTeamLogo: 'https://example.com/home-logo.png',
    homeTeamRank: '1',
    awayTeamId: 'team-2',
    awayTeamName: 'Away Team',
    awayTeamLogo: 'https://example.com/away-logo.png',
    awayTeamRank: '2',
    conferenceId: 1,
    conferenceName: 'Conference A',
    roundId: 1,
    roundName: 'Round 1',
    slot: 'slot-1',
    result: null,
    winnerTeamId: null,
    homeTeamPossiblePoints: null,
    awayTeamPossiblePoints: null,
    homeTeamWinPercentage: null,
    awayTeamWinPercentage: null,
    homeTeamStats: [],
    awayTeamStats: [],
  };

  const mockInitialMatch: MatchType = {
    ...mockMatch,
    awayTeamId: 'team-3', // Different away team in initial match
    winnerTeamId: 'team-1', // Home team won
  };

  describe('Rendering', () => {
    it('should render team name', () => {
      render(
        <TeamBlock
          match={mockMatch}
          variant='home'
          isBracketEnabled={true}
          foundMatchInInitialMatches={undefined}
        />
      );
      expect(screen.getByText('Home Team')).toBeInTheDocument();
    });

    it('should render away team name', () => {
      render(
        <TeamBlock
          match={mockMatch}
          variant='away'
          isBracketEnabled={true}
          foundMatchInInitialMatches={undefined}
        />
      );
      expect(screen.getByText('Away Team')).toBeInTheDocument();
    });

    it('should render team logo with correct alt text', () => {
      render(
        <TeamBlock
          match={mockMatch}
          variant='home'
          isBracketEnabled={true}
          foundMatchInInitialMatches={undefined}
        />
      );
      const logo = screen.getByAltText('Home Team');
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute('src', 'https://example.com/home-logo.png');
    });

    it('should not render logo when logo is null', () => {
      const matchWithoutLogo = {
        ...mockMatch,
        homeTeamLogo: null,
      };
      render(
        <TeamBlock
          match={matchWithoutLogo}
          variant='home'
          isBracketEnabled={true}
          foundMatchInInitialMatches={undefined}
        />
      );
      expect(screen.queryByAltText('Home Team')).not.toBeInTheDocument();
    });

    it('should render empty team name when name is null', () => {
      const matchWithoutTeamName = {
        ...mockMatch,
        homeTeamName: null,
      };
      const { container } = render(
        <TeamBlock
          match={matchWithoutTeamName}
          variant='home'
          isBracketEnabled={true}
          foundMatchInInitialMatches={undefined}
        />
      );
      const teamNameParagraph = container.querySelector('p');
      expect(teamNameParagraph?.textContent).toBe('');
    });
  });

  describe('Team Name Decoration', () => {
    it('should have unset decoration when bracket is enabled', () => {
      render(
        <TeamBlock
          match={mockMatch}
          variant='home'
          isBracketEnabled={true}
          foundMatchInInitialMatches={mockInitialMatch}
        />
      );
      const teamName = screen.getByText('Home Team');
      expect(teamName.className).toContain('unset');
    });

    it('should have line-through when bracket disabled and team did not win', () => {
      const { container } = render(
        <TeamBlock
          match={mockMatch}
          variant='away'
          isBracketEnabled={false}
          foundMatchInInitialMatches={mockInitialMatch}
        />
      );
      const teamName = screen.getByText('Away Team');
      expect(teamName.className).toContain('line-through');
    });

    it('should have unset decoration when team matches winner', () => {
      render(
        <TeamBlock
          match={mockMatch}
          variant='home'
          isBracketEnabled={false}
          foundMatchInInitialMatches={mockInitialMatch}
        />
      );
      const teamName = screen.getByText('Home Team');
      expect(teamName.className).toContain('unset');
    });

    it('should have unset decoration when no initial match found', () => {
      render(
        <TeamBlock
          match={mockMatch}
          variant='home'
          isBracketEnabled={false}
          foundMatchInInitialMatches={undefined}
        />
      );
      const teamName = screen.getByText('Home Team');
      expect(teamName.className).toContain('unset');
    });
  });

  describe('User Wrong Pick Display', () => {
    it('should display userWrongPick when provided', () => {
      render(
        <TeamBlock
          match={mockMatch}
          variant='home'
          isBracketEnabled={true}
          foundMatchInInitialMatches={undefined}
          userWrongPick={{ teamName: 'Wrong Pick Team', teamRank: '5' }}
        />
      );
      expect(screen.getByText('Wrong Pick Team')).toBeInTheDocument();
    });

    it('should not display userWrongPick when teamName is null', () => {
      render(
        <TeamBlock
          match={mockMatch}
          variant='home'
          isBracketEnabled={true}
          foundMatchInInitialMatches={undefined}
          userWrongPick={{ teamName: null, teamRank: '5' }}
        />
      );
      expect(screen.queryByText('Wrong Pick Team')).not.toBeInTheDocument();
    });

    it('should not display userWrongPick when not provided', () => {
      const { container } = render(
        <TeamBlock
          match={mockMatch}
          variant='home'
          isBracketEnabled={true}
          foundMatchInInitialMatches={undefined}
        />
      );
      const wrongPickElements = container.querySelectorAll('.absolute');
      expect(wrongPickElements).toHaveLength(0);
    });

    it('should position wrong pick at bottom-5 for home variant', () => {
      const { container } = render(
        <TeamBlock
          match={mockMatch}
          variant='home'
          isBracketEnabled={true}
          foundMatchInInitialMatches={undefined}
          userWrongPick={{ teamName: 'Wrong Team', teamRank: null }}
        />
      );
      const wrongPickElement = container.querySelector('.bottom-5');
      expect(wrongPickElement).toBeInTheDocument();
    });

    it('should position wrong pick at top-5 for away variant', () => {
      const { container } = render(
        <TeamBlock
          match={mockMatch}
          variant='away'
          isBracketEnabled={true}
          foundMatchInInitialMatches={undefined}
          userWrongPick={{ teamName: 'Wrong Team', teamRank: null }}
        />
      );
      const wrongPickElement = container.querySelector('.top-5');
      expect(wrongPickElement).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('should handle match without logo gracefully', () => {
      const matchWithoutLogo = {
        ...mockMatch,
        homeTeamLogo: null,
      };
      render(
        <TeamBlock
          match={matchWithoutLogo}
          variant='home'
          isBracketEnabled={true}
          foundMatchInInitialMatches={undefined}
        />
      );
      expect(screen.getByText('Home Team')).toBeInTheDocument();
    });

    it('should handle undefined match', () => {
      const { container } = render(
        <TeamBlock
          match={undefined}
          variant='home'
          isBracketEnabled={true}
          foundMatchInInitialMatches={undefined}
        />
      );
      // Should render without crashing
      expect(container.querySelector('.relative')).toBeInTheDocument();
    });

    it('should render both home and away variants correctly', () => {
      const { rerender } = render(
        <TeamBlock
          match={mockMatch}
          variant='home'
          isBracketEnabled={true}
          foundMatchInInitialMatches={undefined}
        />
      );
      expect(screen.getByText('Home Team')).toBeInTheDocument();

      rerender(
        <TeamBlock
          match={mockMatch}
          variant='away'
          isBracketEnabled={true}
          foundMatchInInitialMatches={undefined}
        />
      );
      expect(screen.getByText('Away Team')).toBeInTheDocument();
    });
  });
});
