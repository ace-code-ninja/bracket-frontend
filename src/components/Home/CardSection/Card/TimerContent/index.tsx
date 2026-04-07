import { LockIcon } from 'lucide-react';

import { isDateAfterNow, isSameOrBeforeToday } from '@/utils/date.utils.ts';

import { AwaitingCloseSelectionsTimer } from './AwaitingCloseSelectionsTimer.tsx';
import { AwaitingStartTimer } from './AwaitingStartTimer.tsx';

export const TimerContent = ({
  closeSelectionsUtc,
  openSelectionsUtc,
}: {
  closeSelectionsUtc?: string;
  openSelectionsUtc?: string;
}) => {
  const isNotStarted = isDateAfterNow(openSelectionsUtc);
  const isSelectionsStarted =
    isSameOrBeforeToday(openSelectionsUtc) &&
    isDateAfterNow(closeSelectionsUtc);

  if (openSelectionsUtc && isNotStarted) {
    return <AwaitingStartTimer date={openSelectionsUtc} />;
  }

  if (closeSelectionsUtc && isSelectionsStarted) {
    return <AwaitingCloseSelectionsTimer date={closeSelectionsUtc} />;
  }

  return (
    <div>
      <p className='flex items-center justify-center gap-2 uppercase font-medium'>
        <LockIcon className='w-4 h-4 ' />
        Bracket locked
      </p>
    </div>
  );
};
