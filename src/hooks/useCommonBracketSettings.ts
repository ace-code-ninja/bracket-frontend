import { useEffect } from 'react';

import dayjs from 'dayjs';

import { useGetBracketsQuery } from '@/api/brackets/getBrackets';

import { useUserSelections } from '@/hooks/useUserSelections.ts';

import { useGameStore } from '@/store/zustand/useGame.store.ts';

import { isDateAfterNow, isDateBeforeNow } from '@/utils/date.utils.ts';
import {
  findCloseBracketEarliestDate,
  findCloseBracketLatestDate,
  findOpenBracketEarliestDate,
} from '@/utils/findDate';

/*
  This hook is used in the MainScreen, OverallLeaderboardPage
  It's used to get setting for all brackets and return the common data
 */
export const useCommonBracketSettings = () => {
  const { data: allBracketsSettings = [], isLoading: isLoadingBrackets } =
    useGetBracketsQuery();

  const { isUserSelectionsExists } = useUserSelections();
  const { setIsBracketsOpened, hasUserJoinedOrCreatedLeague } = useGameStore();

  const openBracketEarliestDate =
    findOpenBracketEarliestDate(allBracketsSettings);
  const closeBracketEarliestDate =
    findCloseBracketEarliestDate(allBracketsSettings);
  const closeBracketLatestDate =
    findCloseBracketLatestDate(allBracketsSettings);

  // Formatted the earliest openSelectionsUtc from all brackets
  const openSelectionsFormattedDate = openBracketEarliestDate
    ? dayjs(openBracketEarliestDate).format('dddd, MMMM D')
    : null;

  // Formatted the earliest closeSelectionUtc from all brackets
  const submitBracketDeadline = closeBracketEarliestDate
    ? dayjs(closeBracketEarliestDate).format('dddd, MMMM D')
    : null;

  // Based on the latest closeSelectionUtc from all brackets
  const hasTheDeadlinePassed = closeBracketLatestDate
    ? isDateBeforeNow(dayjs(closeBracketLatestDate))
    : false;

  // The Bracket is open if one of the brackets is open
  const isBracketsOpened = openBracketEarliestDate
    ? isDateBeforeNow(dayjs(openBracketEarliestDate))
    : false;

  // the deadline is passed and user has made picks
  const isUsersScoreAvailable = hasTheDeadlinePassed && isUserSelectionsExists;

  useEffect(() => {
    if (isBracketsOpened) setIsBracketsOpened(isBracketsOpened);
  }, [isBracketsOpened, setIsBracketsOpened]);

  return {
    isBracketsOpened, // the earliest bracket is open
    isGetMatchesLoading: isLoadingBrackets,
    isGameAwaitingStart: openBracketEarliestDate
      ? isDateAfterNow(dayjs(openBracketEarliestDate))
      : false, // open/close bracket and leaderboard
    isUserSelectionsExists, // is any selection made?
    isUsersScoreAvailable,
    hasUserJoinedOrCreatedLeague, // user has joined or created a league
    hasTheDeadlinePassed, // the last bracket closeSelectionUtc is passed
    openSelectionsFormattedDate, // using in text messages
    submitBracketDeadline,
  };
};
