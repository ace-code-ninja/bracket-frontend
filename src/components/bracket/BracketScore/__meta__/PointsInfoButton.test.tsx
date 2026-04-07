import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { PointsInfoButton } from '@/components/bracket/BracketScore/PointsInfoButton';

vi.mock('@/hooks/useUserSelections.ts', () => ({
  useUserSelections: vi.fn(() => ({
    userSelections: [
      {
        pointStats: [
          { roundId: 1, regionId: 1, points: 10 },
          { roundId: 2, regionId: 1, points: 20 },
          { roundId: 3, regionId: 1, points: 30 },
          { roundId: 4, regionId: 1, points: 40 },
          { roundId: 5, regionId: 1, points: 50 },
          { roundId: 6, regionId: 1, points: 60 },
        ],
      },
    ],
  })),
}));

vi.mock('@/store/zustand/useGame.store.ts', () => ({
  useGameStore: vi.fn(() => ({
    selectedCompetition: 'test-competition',
  })),
}));

vi.mock('@/api/brackets/getBracket', () => ({
  useGetBracketQuery: vi.fn(() => ({
    data: {
      rounds: [
        { id: 1, name: 'First Round' },
        { id: 2, name: 'Second Round' },
        { id: 3, name: 'Sweet 16' },
        { id: 4, name: 'Elite Eight' },
        { id: 5, name: 'Final Four' },
        { id: 6, name: 'Championship' },
      ],
    },
  })),
}));

describe('PointsInfoButton', () => {
  it('should render the info button', () => {
    render(<PointsInfoButton />);

    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    expect(button.querySelector('svg')).toBeInTheDocument();
  });

  it('should open dialog when button is clicked', async () => {
    const user = userEvent.setup();
    render(<PointsInfoButton />);

    const button = screen.getByRole('button');
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText('Points by rounds')).toBeInTheDocument();
    });
  });

  it('should display modal header with title and description', async () => {
    const user = userEvent.setup();
    render(<PointsInfoButton />);

    const button = screen.getByRole('button');
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText('Points by rounds')).toBeInTheDocument();
      expect(
        screen.getByText(
          'You can see your points by rounds for current bracket'
        )
      ).toBeInTheDocument();
    });
  });

  it('should display all round points', async () => {
    const user = userEvent.setup();
    render(<PointsInfoButton />);

    const button = screen.getByRole('button');
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText('First Round')).toBeInTheDocument();
      expect(screen.getByText('Second Round')).toBeInTheDocument();
      expect(screen.getByText('Sweet 16')).toBeInTheDocument();
      expect(screen.getByText('Elite Eight')).toBeInTheDocument();
      expect(screen.getByText('Final Four')).toBeInTheDocument();
      expect(screen.getByText('Championship')).toBeInTheDocument();
    });
  });

  it('should display correct point values for each round', async () => {
    const user = userEvent.setup();
    render(<PointsInfoButton />);

    const button = screen.getByRole('button');
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText('10')).toBeInTheDocument();
      expect(screen.getByText('20')).toBeInTheDocument();
      expect(screen.getByText('30')).toBeInTheDocument();
      expect(screen.getByText('40')).toBeInTheDocument();
      expect(screen.getByText('50')).toBeInTheDocument();
      expect(screen.getByText('60')).toBeInTheDocument();
    });
  });

  it('should close dialog when clicking outside', async () => {
    const user = userEvent.setup();
    render(<PointsInfoButton />);

    const button = screen.getByRole('button');
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText('Points by rounds')).toBeInTheDocument();
    });

    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(screen.queryByText('Points by rounds')).not.toBeInTheDocument();
    });
  });
});
