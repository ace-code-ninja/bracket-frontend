import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { LeaderBoardItem } from '../index';

// Mock child components
vi.mock('../RowUI', () => ({
  RowUI: ({ index, ...props }: any) => (
    <div data-testid='row-ui'>
      RowUI - Index: {index} - User: {props.username}
    </div>
  ),
}));

vi.mock('../ClickableWrapper', () => ({
  ClickableWrapper: ({ children, userId }: any) => (
    <div data-testid='clickable-wrapper' data-user-id={userId}>
      {children}
    </div>
  ),
}));

describe('LeaderBoardItem', () => {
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
  });

  describe('Non-clickable mode', () => {
    it('should render RowUI without ClickableWrapper when isClickable is false', () => {
      render(<LeaderBoardItem {...mockLeaderboardItem} isClickable={false} />);

      expect(screen.getByTestId('row-ui')).toBeInTheDocument();
      expect(screen.queryByTestId('clickable-wrapper')).not.toBeInTheDocument();
    });

    it('should render RowUI without ClickableWrapper by default', () => {
      render(<LeaderBoardItem {...mockLeaderboardItem} />);

      expect(screen.getByTestId('row-ui')).toBeInTheDocument();
      expect(screen.queryByTestId('clickable-wrapper')).not.toBeInTheDocument();
    });

    it('should pass correct props to RowUI', () => {
      render(<LeaderBoardItem {...mockLeaderboardItem} />);

      expect(screen.getByText(/TestUser/)).toBeInTheDocument();
      expect(screen.getByText(/Index: 0/)).toBeInTheDocument();
    });
  });

  describe('Clickable mode', () => {
    it('should render RowUI wrapped in ClickableWrapper when isClickable is true', () => {
      render(<LeaderBoardItem {...mockLeaderboardItem} isClickable={true} />);

      expect(screen.getByTestId('clickable-wrapper')).toBeInTheDocument();
      expect(screen.getByTestId('row-ui')).toBeInTheDocument();
    });

    it('should pass userId to ClickableWrapper', () => {
      render(<LeaderBoardItem {...mockLeaderboardItem} isClickable={true} />);

      const wrapper = screen.getByTestId('clickable-wrapper');
      expect(wrapper).toHaveAttribute('data-user-id', 'user-123');
    });
  });

  describe('Props handling', () => {
    it('should handle variant prop', () => {
      render(<LeaderBoardItem {...mockLeaderboardItem} variant='current' />);

      expect(screen.getByTestId('row-ui')).toBeInTheDocument();
    });

    it('should handle isCurrentTournamentEnded prop', () => {
      render(
        <LeaderBoardItem
          {...mockLeaderboardItem}
          isCurrentTournamentEnded={true}
        />
      );

      expect(screen.getByTestId('row-ui')).toBeInTheDocument();
    });

    it('should handle different index values', () => {
      const { rerender } = render(
        <LeaderBoardItem {...mockLeaderboardItem} index={0} />
      );
      expect(screen.getByText(/Index: 0/)).toBeInTheDocument();

      rerender(<LeaderBoardItem {...mockLeaderboardItem} index={5} />);
      expect(screen.getByText(/Index: 5/)).toBeInTheDocument();
    });
  });
});
