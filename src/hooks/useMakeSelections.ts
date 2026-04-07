import { useMemo } from 'react';

import { BracketAdapter } from '@/api/brackets/BracketAdapter';
import { useCreateSelectionsMutation } from '@/api/user-selections/createSelections.ts';
import {
  CreateSelectionsReqBodyV1,
  UpdateSelectionsReqBodyV1,
} from '@/api/user-selections/types';
import { useUpdateSelectionsMutation } from '@/api/user-selections/updateSelections.ts';

import { useToast } from '@/components/ui/use-toast.ts';

import analytics from '@/hooks/GoogleAnalytics/analytics.ts';
import { useBracketByCompetition } from '@/hooks/useBracketByCompetition.ts';
import { useModals } from '@/hooks/useModals.ts';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';
import { useGameStore } from '@/store/zustand/useGame.store.ts';

// Turn bets on/off
const BETS_ON = false;

export const useMakeSelections = () => {
  const { toast } = useToast();
  const {
    setIsMakeBetModalOpen,
    setIsLoginModalOpen,
    setIsCongratsSavePicksModalOpen,
  } = useModals();
  const { initialSelections, selections } = useMatchesStore();
  const { userSelectionsInfo } = useBracketByCompetition();

  const mutationConfig = {
    onSuccess: () => {
      analytics.sendEvent({
        event: 'bracket_submitted',
        bracket_submitted_count: 1,
      });

      if (BETS_ON) {
        // Open make bet modal
        setIsMakeBetModalOpen(true);
      } else {
        // Open congrats save picks modal
        setIsCongratsSavePicksModalOpen(true);
      }
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      console.log('error', error);

      if (error?.status === 401) {
        setIsLoginModalOpen(true);
        return;
      }

      toast({
        title: 'Something went wrong...',
        variant: 'destructive',
      });
    },
  };

  const { mutate: triggerCreate, isPending: isCreateSelectionsLoading } =
    useCreateSelectionsMutation({
      mutationConfig,
    });
  const { mutate: triggerUpdate, isPending: isUpdateSelectionsLoading } =
    useUpdateSelectionsMutation({
      mutationConfig,
    });

  const { selectedCompetition } = useGameStore();

  const formattedSelections = useMemo(
    () =>
      selections.map((x) => ({
        selectionMatchId: x.matchId,
        winnerTeamId: x.winnerTeamId,
      })),
    [selections]
  );

  const handleCreateSelections = async (answer: number) => {
    return triggerCreate({
      bracketId: selectedCompetition,
      ...BracketAdapter.transformToCreateSelectionsReqBodyV2({
        answer,
        selectionMatches:
          formattedSelections as CreateSelectionsReqBodyV1['selectionMatches'],
      }),
    });
  };

  const handleUpdateSelections = async (answer: number) => {
    if (!userSelectionsInfo) {
      throw new Error('User selectionId is required');
    }

    return triggerUpdate({
      bracketId: selectedCompetition,
      id: userSelectionsInfo.userSelectionId,
      ...BracketAdapter.transformToCreateSelectionsReqBodyV2({
        answer,
        selectionMatches:
          formattedSelections as UpdateSelectionsReqBodyV1['selectionMatches'],
      }),
    });
  };

  const handleSelections = async (answer: number) => {
    if (initialSelections?.length && userSelectionsInfo) {
      console.log('Updating selections');
      return await handleUpdateSelections(answer);
    }
    console.log('Creating selections');
    return await handleCreateSelections(answer);
  };

  return {
    handleSelections,
    isCreateSelectionsLoading,
    isUpdateSelectionsLoading,
  };
};
