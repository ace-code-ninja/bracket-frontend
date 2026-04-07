import { useEffect } from 'react';

import { useGetBracketQuery } from '@/api/brackets/getBracket';

import { useColorMode } from '@/components/ui/color-mode';

import { getGameStatus } from '@/hooks/GoogleAnalytics/helpers.ts';
import { useUserLeagues } from '@/hooks/useUserLeagues.ts';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';
import { useGameStore } from '@/store/zustand/useGame.store.ts';
import { useThemePreferenceStore } from '@/store/zustand/useThemePreference.store';

import { hasMarchMadnessFinished } from '@/utils/constants.ts';
import { isDateAfterNow, isDateBeforeNow } from '@/utils/date.utils.ts';

export const useBracketSettings = () => {
  const {
    isBracketsOpened,
    setHasUserJoinedOrCreatedLeague,
    selectedCompetition,
  } = useGameStore();
  const {
    bracketSetting: bracketSettingByCurrentCompetition, // by competition
    conferences,
    selectedConferenceId,
  } = useMatchesStore();

  const {
    data,
    isLoading: isGetMatchesLoading,
    isError: isGetMatchesError,
  } = useGetBracketQuery(selectedCompetition);

  const { setColorMode } = useColorMode();
  const { shouldApplyBracketTheme, markBracketThemeApplied, hasUserOverride } =
    useThemePreferenceStore();

  // Update theme based on bracket's themeMode only on first visit
  useEffect(() => {
    const bracketId = data?.bracketSetting?.bracketId;
    const themeMode = data?.bracketSetting?.theme?.themeMode;

    if (!bracketId || !themeMode) {
      return;
    }

    // Only apply bracket theme if:
    // 1. User hasn't manually overridden theme for this bracket
    // 2. This is the first time we're applying theme for this bracket
    if (!hasUserOverride(bracketId) && shouldApplyBracketTheme(bracketId)) {
      setColorMode(themeMode);
      markBracketThemeApplied(bracketId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.bracketSetting?.bracketId, data?.bracketSetting?.theme?.themeMode]);

  const { leagues } = useUserLeagues();

  const openSelectionsUtc =
    bracketSettingByCurrentCompetition?.openSelectionsUtc ?? '';
  const closeSelectionsUtc =
    bracketSettingByCurrentCompetition?.closeSelectionsUtc ?? '';

  const isCurrentCompetitionAwaitingStart = isDateAfterNow(openSelectionsUtc);
  const isSelectionsClosed = isDateBeforeNow(closeSelectionsUtc);

  return {
    bracketId: data?.bracketSetting?.bracketId,
    bracket_section: conferences.find(
      (conference) => conference.conferenceId === selectedConferenceId
    )?.name, // uses for GA
    closeSelectionsUtc,
    isBracketsOpened,
    isGetMatchesError,
    isGetMatchesLoading,
    isSelectionsClosed,
    game_status: getGameStatus({
      isBracketsOpened,
      isGameAwaitingStart: isCurrentCompetitionAwaitingStart,
      isSelectionsClosed,
      hasMarchMadnessFinished,
    }), // uses for GA
    tiebreakerQuestion: data?.bracketSetting.tiebreakerQuestion,
    tournament_name: data?.bracketSetting.tournamentName,
    tournamentType: data?.bracketSetting?.tournamentType,
    primaryColor: bracketSettingByCurrentCompetition?.theme?.primaryColor,
  };
};
