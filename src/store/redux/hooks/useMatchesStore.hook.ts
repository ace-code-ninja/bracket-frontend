import { useCallback } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { useGameStore } from '@/store/zustand/useGame.store.ts';

import {
  BracketSettingType,
  MatchSelectionType,
  MatchType,
} from '@/@types/api.types.ts';
import { StoreConferenceType } from '@/@types/custom.types.ts';

import { RootState } from '..';
import {
  CLEAR_BRACKET,
  CLEAR_SELECTIONS,
  CompetitionKey,
  FILL_MATCHES_BY_PREDEFINED_SELECTIONS,
  FULL_CLEAR_BRACKET_STORE,
  RANDOMIZE_BRACKET,
  RANDOMIZE_CURRENT_CONFERENCE,
  SET_BRACKET_SETTING,
  SET_CONFERENCES,
  SET_INITIAL_SELECTIONS_BY_COMPETITION,
  SET_IS_BRACKET_ENABLED,
  SET_MATCHES,
  SET_SELECTED_CONFERENCE_ID,
  SET_SELECTED_ROUND_ID,
  SET_SELECTION_BY_COMPETITION,
  SET_TAB_INDEX,
  SET_TIEBREAKER_VALUE,
  SetSelectionType,
} from '../slices/matches.slice';

export const useMatchesStore = () => {
  const dispatch = useDispatch();
  const { selectedCompetition } = useGameStore();
  const matchesState = useSelector((state: RootState) => state.matches);

  const setSelectedConferenceId = useCallback(
    (payload: { competition: CompetitionKey; data: number }) =>
      dispatch(SET_SELECTED_CONFERENCE_ID(payload)),
    [dispatch]
  );
  const setSelectedRoundId = useCallback(
    (payload: { competition: CompetitionKey; data: number }) =>
      dispatch(SET_SELECTED_ROUND_ID(payload)),
    [dispatch]
  );

  // New logic for separate brackets
  const setInitialSelectionsByCompetition = useCallback(
    ({
      competition,
      data,
    }: {
      competition: CompetitionKey;
      data: MatchSelectionType[];
    }) => {
      dispatch(
        SET_INITIAL_SELECTIONS_BY_COMPETITION({
          competition,
          data,
        })
      );
    },
    [dispatch]
  );

  // New logic for separate brackets
  const setSelection = useCallback(
    (data: SetSelectionType) => {
      dispatch(
        SET_SELECTION_BY_COMPETITION({ competition: selectedCompetition, data })
      );
    },
    [dispatch, selectedCompetition]
  );
  const setConferences = useCallback(
    (payload: { competition: CompetitionKey; data: StoreConferenceType[] }) =>
      dispatch(SET_CONFERENCES(payload)),
    [dispatch]
  );
  const setMatches = useCallback(
    (payload: { competition: CompetitionKey; data: MatchType[] }) =>
      dispatch(SET_MATCHES(payload)),
    [dispatch]
  );
  const setTabIndex = useCallback(
    (payload: { competition: CompetitionKey; data: number }) =>
      dispatch(SET_TAB_INDEX(payload)),
    [dispatch]
  );

  const fillMatchesByPredefinedSelections = useCallback(() => {
    dispatch(
      FILL_MATCHES_BY_PREDEFINED_SELECTIONS({
        competition: selectedCompetition,
      })
    );
  }, [dispatch, selectedCompetition]);

  // New logic for separate brackets
  const clearBracket = useCallback(() => {
    dispatch(CLEAR_BRACKET({ competition: selectedCompetition }));
    dispatch(CLEAR_SELECTIONS({ competition: selectedCompetition }));
  }, [dispatch, selectedCompetition]);

  // New logic for separate brackets
  const randomizeBracket = useCallback(
    () => dispatch(RANDOMIZE_BRACKET({ competition: selectedCompetition })),
    [dispatch, selectedCompetition]
  );
  const setTiebreakerValue = useCallback(
    (payload: { competition: CompetitionKey; data: number }) =>
      dispatch(SET_TIEBREAKER_VALUE(payload)),
    [dispatch]
  );
  const setBracketSetting = useCallback(
    (payload: { competition: CompetitionKey; data: BracketSettingType }) =>
      dispatch(SET_BRACKET_SETTING(payload)),
    [dispatch]
  );
  const setIsBracketEnabled = useCallback(
    (payload: { competition: CompetitionKey; isEnabled: boolean }) =>
      dispatch(SET_IS_BRACKET_ENABLED(payload)),
    [dispatch]
  );

  // New logic for separate brackets
  const randomizeCurrentConference = useCallback(
    () =>
      dispatch(
        RANDOMIZE_CURRENT_CONFERENCE({ competition: selectedCompetition })
      ),
    [dispatch, selectedCompetition]
  );

  const fullClearBracketStore = useCallback(
    () => dispatch(FULL_CLEAR_BRACKET_STORE()),
    [dispatch]
  );

  return {
    bracketSetting: matchesState?.[selectedCompetition]?.bracketSetting,
    conferences: matchesState?.[selectedCompetition]?.conferences ?? [],
    initialMatches: matchesState?.[selectedCompetition]?.initialMatches ?? [],
    initialSelections:
      matchesState?.[selectedCompetition]?.initialSelections ?? [],
    isBracketEnabled: matchesState?.[selectedCompetition]?.isBracketEnabled,
    lastFilledSlot: matchesState?.[selectedCompetition]?.lastFilledSlot,
    matches: matchesState?.[selectedCompetition]?.matches ?? [],
    selectedConferenceId:
      matchesState?.[selectedCompetition]?.selectedConferenceId ?? null,
    selectedRoundId:
      matchesState?.[selectedCompetition]?.selectedRoundId ?? null,
    selections: matchesState?.[selectedCompetition]?.selections ?? [],
    tabIndex: matchesState?.[selectedCompetition]?.tabIndex ?? 0,
    tiebreakerValue: matchesState?.[selectedCompetition]?.tiebreakerValue ?? '',

    setSelectedConferenceId,
    setSelectedRoundId,
    setInitialSelectionsByCompetition, // New logic for separate brackets
    setSelection,
    setConferences,
    setMatches,
    setTabIndex,
    fillMatchesByPredefinedSelections,
    clearBracket,
    randomizeBracket,
    setTiebreakerValue,
    setBracketSetting,
    setIsBracketEnabled,
    randomizeCurrentConference,

    fullClearBracketStore,
  };
};
