import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);
dayjs.extend(isSameOrAfter);

// On the 8th April at 3am UTC we should show 3.6__Home--Game-Over.
const END_OF_CHAMPIONSHIP = dayjs.utc('2026-04-08T03:00:00Z', 'minute');
export const hasMarchMadnessFinished = dayjs
  .utc()
  .isSameOrAfter(END_OF_CHAMPIONSHIP);
