import { ReactNode, useMemo } from 'react';

import { Button } from '@/components/ui/button.tsx';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';

import { dateToCurrentTZ } from '@/utils/date.utils.ts';

import { MatchSelectionType } from '@/@types/api.types.ts';

import { PickedProgressBar } from '../PickedProgressBar/index.tsx';

interface DesktopBracketDesktopProps {
  initialSelections: MatchSelectionType[];
  bracketProgressPercent: number;
  isCompleted: boolean;
  isAllBracketCompleted: boolean;
  isSelectionsNotDirty: boolean;
  isFinalConferenceSelected: boolean;
  isAllConferencesCompleted: boolean;
  renderText(): ReactNode | null;
  renderBtnText(): string;
  onContinueClick(): void;
}
export const DesktopBracketProgress = ({
  renderText,
  renderBtnText,
  initialSelections,
  bracketProgressPercent,
  isCompleted,
  onContinueClick,
  isSelectionsNotDirty,
  isFinalConferenceSelected,
  isAllConferencesCompleted,
}: DesktopBracketDesktopProps) => {
  const { bracketSetting } = useMatchesStore();
  const isBtnShown = useMemo(() => {
    return (
      (isAllConferencesCompleted && !isFinalConferenceSelected) ||
      (isCompleted && !isAllConferencesCompleted)
    );
  }, [isAllConferencesCompleted, isCompleted, isFinalConferenceSelected]);

  return (
    <div className='bg-navigation py-8 px-8'>
      {initialSelections?.length && isSelectionsNotDirty ? (
        <p className='text-center text-lg font-semibold'>
          Your bracket saved! 🎉{' '}
          {bracketSetting?.closeSelectionsUtc && (
            <span className='text-sm block opacity-60'>
              You can change your mind and edit bracket until{' '}
              {dateToCurrentTZ(bracketSetting.closeSelectionsUtc).format(
                'MMM D, YYYY h:mm A'
              )}
            </span>
          )}
        </p>
      ) : (
        <>
          <PickedProgressBar value={bracketProgressPercent} />

          <div className='flex justify-between items-center w-full mt-[16px] font-semibold '>
            <span className='flex gap-2 items-center justify-center'>
              {renderText()}
            </span>
            {isBtnShown && (
              <Button className='h-[32px] w-[160px]' onClick={onContinueClick}>
                {renderBtnText()}
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  );
};
