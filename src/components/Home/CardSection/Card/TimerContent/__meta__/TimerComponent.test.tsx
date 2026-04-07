import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { TimerComponent } from '../Timer.component';

describe('TimerComponent', () => {
  const defaultRemainingTime = {
    days: 5,
    hours: '12',
    minutes: '30',
    seconds: '45',
  };

  it('renders null when remainingTime is undefined', () => {
    const { container } = render(
      <TimerComponent date="2026-03-01T00:00:00Z" remainingTime={undefined} />
    );

    expect(container.firstChild).toBeNull();
  });

  it('renders title when provided', () => {
    render(
      <TimerComponent
        date="2026-03-01T00:00:00Z"
        remainingTime={defaultRemainingTime}
        title="Test Title"
      />
    );

    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  it('does not render title when not provided', () => {
    render(
      <TimerComponent
        date="2026-03-01T00:00:00Z"
        remainingTime={defaultRemainingTime}
      />
    );

    expect(screen.queryByText('Test Title')).not.toBeInTheDocument();
  });

  it('renders days when days > 0', () => {
    render(
      <TimerComponent
        date="2026-03-01T00:00:00Z"
        remainingTime={{ ...defaultRemainingTime, days: 3 }}
      />
    );

    expect(screen.getByText('3d')).toBeInTheDocument();
  });

  it('does not render days when days is 0', () => {
    render(
      <TimerComponent
        date="2026-03-01T00:00:00Z"
        remainingTime={{ ...defaultRemainingTime, days: 0 }}
      />
    );

    expect(screen.queryByText('0d')).not.toBeInTheDocument();
  });

  it('renders hours and minutes', () => {
    render(
      <TimerComponent
        date="2026-03-01T00:00:00Z"
        remainingTime={defaultRemainingTime}
      />
    );

    expect(screen.getByText('12h')).toBeInTheDocument();
    expect(screen.getByText('30m')).toBeInTheDocument();
  });

  it('renders seconds when days is 0 (less than 24 hours remaining)', () => {
    render(
      <TimerComponent
        date="2026-03-01T00:00:00Z"
        remainingTime={{ ...defaultRemainingTime, days: 0 }}
      />
    );

    expect(screen.getByText('45s')).toBeInTheDocument();
  });

  it('does not render seconds when days > 0', () => {
    render(
      <TimerComponent
        date="2026-03-01T00:00:00Z"
        remainingTime={{ ...defaultRemainingTime, days: 2 }}
      />
    );

    expect(screen.queryByText('45s')).not.toBeInTheDocument();
  });

  it('renders time separators', () => {
    render(
      <TimerComponent
        date="2026-03-01T00:00:00Z"
        remainingTime={defaultRemainingTime}
      />
    );

    // Should have colons as separators
    const colons = screen.getAllByText(':');
    expect(colons.length).toBeGreaterThan(0);
  });

  it('renders with zero values correctly', () => {
    render(
      <TimerComponent
        date="2026-03-01T00:00:00Z"
        remainingTime={{
          days: 0,
          hours: '00',
          minutes: '00',
          seconds: '00',
        }}
      />
    );

    expect(screen.getByText('00h')).toBeInTheDocument();
    expect(screen.getByText('00m')).toBeInTheDocument();
    expect(screen.getByText('00s')).toBeInTheDocument();
  });
});
