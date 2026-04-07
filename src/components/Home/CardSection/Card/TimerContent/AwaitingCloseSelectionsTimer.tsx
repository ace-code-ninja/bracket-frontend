import { useTimer } from '@/hooks/useTimer.ts';

import { TimerComponent } from './Timer.component.tsx';

export const AwaitingCloseSelectionsTimer = ({ date }: { date: string }) => {
  const { remainingTime, isExpired } = useTimer(date, {
    skip: !date,
    onExpired: () => {
      window.location.reload();
    },
  });

  if (isExpired) return <p>Selections closed</p>;

  return (
    <TimerComponent
      date={date}
      remainingTime={remainingTime}
      title='Bracket Submission Deadline:'
    />
  );
};
