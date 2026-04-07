import { useUserSelections } from '@/hooks/useUserSelections';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';
import { useGameStore } from '@/store/zustand/useGame.store';

import { totalCorrectSelections } from '@/utils/bracket.util.ts';
import { isDateBeforeNow } from '@/utils/date.utils.ts';

import { PointsInfoButton } from './PointsInfoButton';

interface BracketScoreProps {
  isViewMode: boolean;
}

export const BracketScore = ({ isViewMode }: BracketScoreProps) => {
  const { selectedCompetition: competition } = useGameStore();
  const { bracketSetting, matches, selections } = useMatchesStore();
  const { points } = useUserSelections({ competition });

  const isSelectionsClosed = isDateBeforeNow(
    bracketSetting?.closeSelectionsUtc
  );

  // Do not show score when viewing another user's bracket
  if (isViewMode) return null;

  // Do not show score before selections are closed
  if (!isSelectionsClosed) return null;

  const correctAnswers = totalCorrectSelections(matches, selections) || '--';
  const totalMatches = matches.length;
  const totalPoints = points || '--';

  return (
    <div className='grid grid-cols-2 gap-4 bg-primary py-2 px-8'>
      <div className='bg-black border-[1px] border-white/40 rounded-xl p-4 text-white flex flex-col md:flex-row gap-2 items-center justify-center'>
        <span className='uppercase'>Correct:</span>
        <span className='text-xl font-bold'>
          {correctAnswers} / {totalMatches}
        </span>
      </div>

      <div className='bg-black border-[1px] border-white/40 rounded-xl p-4 text-white flex flex-col md:flex-row gap-2 items-center justify-center'>
        <span className='uppercase'>Points:</span>
        <span className='text-select text-xl font-bold flex items-center gap-2'>
          {totalPoints} <PointsInfoButton />
        </span>
      </div>
    </div>
  );
};
