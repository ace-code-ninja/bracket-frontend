import { useCallback, useEffect, useState } from 'react';

import dayjs from 'dayjs';

import { FormattedTimerType, dateToCurrentTZ } from '@/utils/date.utils.ts';

export type UseTimerOptions = {
  skip?: boolean;
  onExpired?: () => void;
};

export type FormattedTimerType = {
  days: number;
  hours: string;
  minutes: string;
  seconds: string;
};

export const useTimer = (
  isoDate?: string,
  { skip = false, onExpired }: UseTimerOptions = {}
): { remainingTime: FormattedTimerType; isExpired: boolean } => {
  const [isExpired, setIsExpired] = useState<boolean>(false);

  const getRemainingTime = useCallback<() => FormattedTimerType>(() => {
    const targetDate = dateToCurrentTZ(isoDate).unix();
    const now = dayjs().tz().unix();

    let timeDifference = targetDate - now;

    if (timeDifference <= 0 && !isExpired) {
      timeDifference = 0;
      setIsExpired(true);
      if (onExpired) {
        onExpired();
      }
    }

    const days = Math.floor(timeDifference / (60 * 60 * 24));
    timeDifference -= days * (60 * 60 * 24);

    const hours = Math.floor(timeDifference / (60 * 60));
    timeDifference -= hours * (60 * 60);

    const minutes = Math.floor(timeDifference / 60);
    timeDifference -= minutes * 60;

    const seconds = Math.floor(timeDifference);

    return {
      days: days,
      hours: hours.toString().padStart(2, '0'),
      minutes: minutes.toString().padStart(2, '0'),
      seconds: seconds.toString().padStart(2, '0'),
    };
  }, [isExpired, isoDate, onExpired]);

  const [remainingTime, setRemainingTime] = useState<FormattedTimerType>(
    isoDate
      ? getRemainingTime()
      : {
          days: 0,
          hours: '00',
          minutes: '00',
          seconds: '00',
        }
  );

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    if (!skip) {
      intervalId = setInterval(() => {
        setRemainingTime(getRemainingTime());
      }, 1000);
    }

    return () => clearInterval(intervalId);
  }, [getRemainingTime, isoDate, skip]);

  return { remainingTime, isExpired };
};
