import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AwaitingCloseSelectionsTimer } from '../AwaitingCloseSelectionsTimer';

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

describe('AwaitingCloseSelectionsTimer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders TimerComponent with correct title when not expired', () => {
    mockUseTimer.mockReturnValue({
      remainingTime: {
        days: 3,
        hours: '08',
        minutes: '15',
        seconds: '30',
      },
      isExpired: false,
    });

    render(<AwaitingCloseSelectionsTimer date="2026-04-01T00:00:00Z" />);

    expect(screen.getByTestId('timer-component')).toBeInTheDocument();
    expect(screen.getByTestId('timer-title')).toHaveTextContent(
      'Bracket Submission Deadline:'
    );
  });

  it('renders "Selections closed" when timer is expired', () => {
    mockUseTimer.mockReturnValue({
      remainingTime: {
        days: 0,
        hours: '00',
        minutes: '00',
        seconds: '00',
      },
      isExpired: true,
    });

    render(<AwaitingCloseSelectionsTimer date="2026-01-01T00:00:00Z" />);

    expect(screen.getByText('Selections closed')).toBeInTheDocument();
    expect(screen.queryByTestId('timer-component')).not.toBeInTheDocument();
  });

  it('passes correct date to useTimer', () => {
    mockUseTimer.mockReturnValue({
      remainingTime: {
        days: 2,
        hours: '10',
        minutes: '20',
        seconds: '30',
      },
      isExpired: false,
    });

    render(<AwaitingCloseSelectionsTimer date="2026-06-20T15:00:00Z" />);

    expect(mockUseTimer).toHaveBeenCalledWith(
      '2026-06-20T15:00:00Z',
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

    render(<AwaitingCloseSelectionsTimer date="" />);

    expect(mockUseTimer).toHaveBeenCalledWith(
      '',
      expect.objectContaining({
        skip: true,
      })
    );
  });

  it('displays remaining time correctly', () => {
    mockUseTimer.mockReturnValue({
      remainingTime: {
        days: 7,
        hours: '23',
        minutes: '59',
        seconds: '59',
      },
      isExpired: false,
    });

    render(<AwaitingCloseSelectionsTimer date="2026-04-01T00:00:00Z" />);

    expect(screen.getByTestId('timer-remaining')).toHaveTextContent('7d 23h 59m');
  });
});
