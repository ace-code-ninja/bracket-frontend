import { PropsWithChildren } from 'react';

import dayjs from 'dayjs';

import { FormattedTimerType } from '@/hooks/useTimer.ts';

type TimerComponentProps = {
  date: string;
  remainingTime?: FormattedTimerType;
  title?: string;
};

export function TimerComponent({
  date,
  remainingTime,
  title,
}: TimerComponentProps) {
  if (!remainingTime) return null;
  return (
    <div className='space-y-2'>
      {/* Title*/}
      {title && <p className='uppercase'>{title}</p>}

      {/* Remaining time */}
      <div className='flex justify-center items-center space-x-2'>
        {/* Show days if it's more than 0 */}
        {remainingTime.days > 0 && (
          <>
            <TimeBox>{remainingTime.days}d</TimeBox>
            <span>:</span>
          </>
        )}

        <TimeBox>{remainingTime.hours}h</TimeBox>
        <span>:</span>
        <TimeBox>{remainingTime.minutes}m</TimeBox>

        {/* Show seconds if time left less than 24 hours */}
        {remainingTime.days <= 0 && (
          <>
            <span>:</span>
            <TimeBox>{remainingTime.seconds}s</TimeBox>
          </>
        )}
      </div>

      {/* Date */}
      <p className='text-sm text-center mt-1'>
        {dayjs(date).format('MM/DD/YYYY')}
      </p>
    </div>
  );
}

function TimeBox({ children }: PropsWithChildren) {
  return (
    <div
      className='bg-accent/90 rounded-lg py-2 w-12'
      style={{
        boxShadow: 'inset 0px 2px 4px rgba(18, 18, 18, 0.6)',
      }}
    >
      <span className='text-error font-black'>{children}</span>
    </div>
  );
}
