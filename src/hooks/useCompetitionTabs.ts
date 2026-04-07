import { useEffect } from 'react';

import { useLocation } from '@tanstack/react-router';

import { useGetBracketQuery } from '@/api/brackets/getBracket';
import { useGetBracketsQuery } from '@/api/brackets/getBrackets.ts';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';
import { useGameStore } from '@/store/zustand/useGame.store.ts';

export const useCompetitionTabs = () => {
  const location = useLocation();
  const { selectedCompetition, setSelectedCompetition } = useGameStore();

  const { data: bracketsData = [] } = useGetBracketsQuery();
  const brackets = bracketsData.map((x) => x.bracket);

  const {
    setTabIndex,
    fullClearBracketStore,
    fillMatchesByPredefinedSelections,
    setSelectedConferenceId,
  } = useMatchesStore();

  const { data } = useGetBracketQuery(selectedCompetition);

  useEffect(() => {
    if (location.search?.type) {
      setSelectedCompetition(String(location.search.type));
      return;
    }
    if (!selectedCompetition && brackets[0]?.id) {
      setSelectedCompetition(brackets[0].id);
    }
  }, [
    brackets,
    location.search?.type,
    selectedCompetition,
    setSelectedCompetition,
  ]);

  const tabs = brackets.map((b) => ({
    label: b.name,
    value: b.id,
  }));

  const onTabChange = (value: string) => {
    setSelectedCompetition(value);

    // Clear store when changing the competition
    fullClearBracketStore();

    // Set selected conference id on the first conference from the BE bracket
    const currentConferenceId = data?.conferences?.[0]?.conferenceId ?? null;
    if (!!currentConferenceId && !!data?.conferences?.length) {
      setSelectedConferenceId({
        competition: value,
        data: currentConferenceId,
      });
    }

    // Reset tab index
    setTabIndex({ competition: value, data: 0 });

    fillMatchesByPredefinedSelections();
  };

  return {
    tabs,
    onTabChange,
    selectedCompetition,
  };
};
