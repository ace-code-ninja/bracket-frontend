import { CompetitionTypeEnum } from '@/enums/competition.enum.ts';

export const getGameStatus = ({
  isBracketsOpened,
  isGameAwaitingStart,
  isSelectionsClosed,
  hasMarchMadnessFinished,
}: {
  isBracketsOpened: boolean;
  isGameAwaitingStart: boolean;
  isSelectionsClosed: boolean;
  hasMarchMadnessFinished: boolean;
}): string => {
  if (isGameAwaitingStart) return 'AWAITING_START';
  if (isBracketsOpened && !isSelectionsClosed) return 'UPCOMING';
  if (isBracketsOpened && isSelectionsClosed) return 'IN_PLAY';
  if (hasMarchMadnessFinished) return 'COMPLETED';
  return '';
};
