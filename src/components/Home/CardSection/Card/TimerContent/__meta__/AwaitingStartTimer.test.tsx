import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AwaitingStartTimer } from '../AwaitingStartTimer';

// Mock useTimer hook
vi.mock('@/hooks/useTimer', () => ({
  useTimer: vi.fn(),
}));

// Mock TimerComponent
vi.mock('../Timer.component', () => ({
  TimerComponent: ({
    title,
    remainingTime,
  }: {
    title: string;
    remainingTime: { days: number; hours: string; minutes: string; seconds: string };
  }) => (
    <div data-testid="timer-component">
      <span data-testid="timer-title">{title}</span>
      <span data-testid="timer-remaining">
        {remainingTime?.days}d {remainingTime?.hours}h {remainingTime?.minutes}m
      </span>
    </div>
  ),
}));

import { useTimer } from '@/hooks/useTimer';

const mockUseTimer = vi.mocked(useTimer);

describe('AwaitingStartTimer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders TimerComponent with correct title when not expired', () => {
    mockUseTimer.mockReturnValue({
      remainingTime: {
        days: 5,
        hours: '12',
        minutes: '30',
        seconds: '45',
      },
      isExpired: false,
    });

    render(<AwaitingStartTimer date="2026-03-01T00:00:00Z" />);

    expect(screen.getByTestId('timer-component')).toBeInTheDocument();
    expect(screen.getByTestId('timer-title')).toHaveTextContent(
      'Bracket opens in:'
    );
  });

  it('renders "Selections started" when timer is expired', () => {
    mockUseTimer.mockReturnValue({
      remainingTime: {
        days: 0,
        hours: '00',
        minutes: '00',
        seconds: '00',
      },
      isExpired: true,
    });

    render(<AwaitingStartTimer date="2026-01-01T00:00:00Z" />);

    expect(screen.getByText('Selections started')).toBeInTheDocument();
    expect(screen.queryByTestId('timer-component')).not.toBeInTheDocument();
  });

  it('passes correct date to useTimer', () => {
    mockUseTimer.mockReturnValue({
      remainingTime: {
        days: 1,
        hours: '02',
        minutes: '03',
        seconds: '04',
      },
      isExpired: false,
    });

    render(<AwaitingStartTimer date="2026-05-15T10:00:00Z" />);

    expect(mockUseTimer).toHaveBeenCalledWith(
      '2026-05-15T10:00:00Z',
      expect.objectContaining({
        skip: false,
      })
    );
  });

  it('skips timer when date is empty', () => {
    mockUseTimer.mockReturnValue({
      remainingTime: {
        days: 0,
        hours: '00',
        minutes: '00',
        seconds: '00',
      },
      isExpired: false,
    });

    render(<AwaitingStartTimer date="" />);

    expect(mockUseTimer).toHaveBeenCalledWith(
      '',
      expect.objectContaining({
        skip: true,
      })
    );
  });
});
