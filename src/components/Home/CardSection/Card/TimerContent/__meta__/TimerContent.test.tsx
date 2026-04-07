import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import * as dateUtils from '@/utils/date.utils';

import { TimerContent } from '../index';

// Mock the child components
vi.mock('../AwaitingStartTimer', () => ({
  AwaitingStartTimer: ({ date }: { date: string }) => (
    <div data-testid='awaiting-start-timer'>AwaitingStartTimer: {date}</div>
  ),
}));

vi.mock('../AwaitingCloseSelectionsTimer', () => ({
  AwaitingCloseSelectionsTimer: ({ date }: { date: string }) => (
    <div data-testid='awaiting-close-timer'>
      AwaitingCloseSelectionsTimer: {date}
    </div>
  ),
}));

// Mock date utils
vi.mock('@/utils/date.utils', () => ({
  isDateAfterNow: vi.fn(),
  isSameOrBeforeToday: vi.fn(),
}));

describe('TimerContent', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders AwaitingStartTimer when openSelectionsUtc is in the future', () => {
    vi.mocked(dateUtils.isDateAfterNow).mockReturnValue(true);
    vi.mocked(dateUtils.isSameOrBeforeToday).mockReturnValue(false);

    render(
      <TimerContent
        openSelectionsUtc='2026-03-01T00:00:00Z'
        closeSelectionsUtc='2026-04-01T00:00:00Z'
      />
    );

    expect(screen.getByTestId('awaiting-start-timer')).toBeInTheDocument();
    expect(
      screen.queryByTestId('awaiting-close-timer')
    ).not.toBeInTheDocument();
  });

  it('renders AwaitingCloseSelectionsTimer when selections have started but not closed', () => {
    vi.mocked(dateUtils.isDateAfterNow)
      .mockReturnValueOnce(false) // openSelectionsUtc is not in the future
      .mockReturnValueOnce(true); // closeSelectionsUtc is in the future
    vi.mocked(dateUtils.isSameOrBeforeToday).mockReturnValue(true);

    render(
      <TimerContent
        openSelectionsUtc='2026-01-01T00:00:00Z'
        closeSelectionsUtc='2026-04-01T00:00:00Z'
      />
    );

    expect(screen.getByTestId('awaiting-close-timer')).toBeInTheDocument();
    expect(
      screen.queryByTestId('awaiting-start-timer')
    ).not.toBeInTheDocument();
  });

  it('renders "Bracket locked" when no dates are provided', () => {
    vi.mocked(dateUtils.isDateAfterNow).mockReturnValue(false);
    vi.mocked(dateUtils.isSameOrBeforeToday).mockReturnValue(false);

    render(<TimerContent />);

    expect(screen.getByText('Bracket locked')).toBeInTheDocument();
    expect(
      screen.queryByTestId('awaiting-start-timer')
    ).not.toBeInTheDocument();
    expect(
      screen.queryByTestId('awaiting-close-timer')
    ).not.toBeInTheDocument();
  });

  it('renders "Bracket locked" when selections have closed', () => {
    vi.mocked(dateUtils.isDateAfterNow).mockReturnValue(false);
    vi.mocked(dateUtils.isSameOrBeforeToday).mockReturnValue(true);

    render(
      <TimerContent
        openSelectionsUtc='2026-01-01T00:00:00Z'
        closeSelectionsUtc='2026-02-01T00:00:00Z'
      />
    );

    expect(screen.getByText('Bracket locked')).toBeInTheDocument();
    expect(
      screen.queryByTestId('awaiting-start-timer')
    ).not.toBeInTheDocument();
    expect(
      screen.queryByTestId('awaiting-close-timer')
    ).not.toBeInTheDocument();
  });

  it('prioritizes AwaitingStartTimer over AwaitingCloseSelectionsTimer', () => {
    // When openSelectionsUtc is in the future, show AwaitingStartTimer
    vi.mocked(dateUtils.isDateAfterNow).mockReturnValue(true);
    vi.mocked(dateUtils.isSameOrBeforeToday).mockReturnValue(true);

    render(
      <TimerContent
        openSelectionsUtc='2026-03-01T00:00:00Z'
        closeSelectionsUtc='2026-04-01T00:00:00Z'
      />
    );

    expect(screen.getByTestId('awaiting-start-timer')).toBeInTheDocument();
    expect(
      screen.queryByTestId('awaiting-close-timer')
    ).not.toBeInTheDocument();
  });
});
