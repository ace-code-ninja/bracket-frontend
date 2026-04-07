import { ReactNode, useEffect } from 'react';

import { Box, Flex } from '@chakra-ui/react';

import { Button } from '@/components/ui/button.tsx';

import { PageLoader } from '@/elements/PageLoader';

import { useBracketByCompetition } from '@/hooks/useBracketByCompetition.ts';
import { useMakeSelections } from '@/hooks/useMakeSelections';

import { MatchSelectionType } from '@/@types/api.types.ts';
import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';
import { useGameStore } from '@/store/zustand/useGame.store.ts';
import { isExist } from '@/utils/common.util';

import { PickedProgressBar } from '../PickedProgressBar/index.tsx';

interface MobileBracketDesktopProps {
  initialSelections: MatchSelectionType[];
  bracketProgressPercent: number;
  isCompleted: boolean;
  isAllBracketCompleted: boolean;
  isSelectionsNotDirty: boolean;
  isAllConferencesCompleted: boolean;
  renderText(): ReactNode | null;
  renderBtnText(): string;
  onContinueClick(): void;
}
export const MobileBracketProgress = ({
  renderBtnText,
  renderText,
  initialSelections,
  bracketProgressPercent,
  isCompleted,
  isAllBracketCompleted,
  onContinueClick,
  isSelectionsNotDirty,
  isAllConferencesCompleted,
}: MobileBracketDesktopProps) => {
  const { isCreateSelectionsLoading, isUpdateSelectionsLoading } =
    useMakeSelections();
  const { setTiebreakerValue } = useMatchesStore();
  const { userSelectionsInfo } = useBracketByCompetition();
  const { selectedCompetition: competition } = useGameStore();

  useEffect(() => {
    if (isExist(userSelectionsInfo?.answer)) {
      setTiebreakerValue({
        competition,
        data: Number(userSelectionsInfo?.answer),
      });
    }
  }, [competition, setTiebreakerValue, userSelectionsInfo?.answer]);

  return (
    <>
      {(isUpdateSelectionsLoading || isCreateSelectionsLoading) && (
        <PageLoader />
      )}
      {initialSelections?.length && isSelectionsNotDirty ? null : (
        <Box
          className='bg-primary text-white'
          bottom='0'
          p='24px'
          w='100%'
          zIndex='10'
        >
          <Flex
            alignItems='center'
            fontSize='12px'
            fontWeight='600'
            gap='8px'
            justifyContent='flex-start'
            pb='16px'
            w='100%'
          >
            {renderText()}
          </Flex>

          <PickedProgressBar value={bracketProgressPercent} />

          {(isCompleted ||
            isAllConferencesCompleted ||
            isAllBracketCompleted) && (
            <Button className='w-full mt-4' onClick={onContinueClick}>
              {renderBtnText()}
            </Button>
          )}
        </Box>
      )}
    </>
  );
};
