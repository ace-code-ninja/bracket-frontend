import { useUserSelections } from '@/hooks/useUserSelections.ts';

import { useGameStore } from '@/store/zustand/useGame.store.ts';

export const useBracketByCompetition = () => {
  const { selectedCompetition } = useGameStore();

  const { userSelections } = useUserSelections({
    competition: selectedCompetition,
  });

  const userSelectionsInfo = userSelections.find(
    (us) => us.competition === selectedCompetition
  );

  return {
    userSelectionsInfo, // uses in TiebreackerInput and BracketProgressMobile
  };
};
