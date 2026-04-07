import { useMemo } from 'react';

import { BracketAdapter } from '@/api/brackets/BracketAdapter';
import { useGetBracketRawQuery } from '@/api/brackets/getBracketRaw';
import { useGetSelectionsQuery } from '@/api/user-selections/getSelections';
import { useGetUserSelectionsByUserQuery } from '@/api/user-selections/getUserSelectionsByUser';

import { GetMatchesResponseExtended } from '@/@types/api.types';

import { findSelectedTeam } from '../utils/bracket/findSelectedTeam';

interface UseBracketIdViewParams {
  bracketId: string;
  viewUserId?: string;
}

export const useBracketIdView = ({
  bracketId,
  viewUserId,
}: UseBracketIdViewParams) => {
  const isViewMode = !!viewUserId;

  const {
    data: rawBracketData,
    isFetching: isBracketFetching,
    isLoading: isBracketLoading,
  } = useGetBracketRawQuery(bracketId);

  const {
    data: ownSelectionsData,
    isFetching: isOwnSelectionsFetching,
    isLoading: isOwnSelectionsLoading,
  } = useGetSelectionsQuery({
    competition: isViewMode ? undefined : bracketId,
  });

  const {
    data: viewUserSelectionsData,
    isFetching: isViewUserSelectionsFetching,
    isLoading: isViewUserSelectionsLoading,
  } = useGetUserSelectionsByUserQuery(
    isViewMode ? viewUserId : undefined,
    bracketId
  );

  const userSelectionsData = isViewMode
    ? viewUserSelectionsData
    : ownSelectionsData;

  const isFetching = isViewMode
    ? isBracketFetching || isViewUserSelectionsFetching
    : isBracketFetching || isOwnSelectionsFetching;

  const isLoading = isViewMode
    ? isBracketLoading || isViewUserSelectionsLoading
    : isBracketLoading || isOwnSelectionsLoading;

  const data = useMemo((): GetMatchesResponseExtended | undefined => {
    if (!rawBracketData) return undefined;

    const userSelection = userSelectionsData?.userSelections?.[0];
    const selectionMatchups = userSelection?.selectionMatches || [];

    const selectionMap = new Map(
      selectionMatchups.map((selection) => [
        selection.matchId,
        selection.winnerTeamId,
      ])
    );

    const adaptedData = BracketAdapter.adapt(rawBracketData);

    const matchesWithSelections = adaptedData.matches.map((match) => {
      const userWinnerId = selectionMap.get(match.matchId);

      if (!userWinnerId) {
        return match;
      }

      const selectedTeam = findSelectedTeam(
        userWinnerId,
        match,
        adaptedData.matches
      );

      return {
        ...match,
        selectedTeam,
      };
    });

    return {
      ...adaptedData,
      matches: matchesWithSelections,
      rounds: rawBracketData.rounds
        .filter((round) =>
          rawBracketData.matchups.some(
            (matchup) => matchup.round.id === round.id
          )
        )
        .map((round) => {
          return {
            ...round,
            name: BracketAdapter.resolveRoundName(
              round,
              rawBracketData.bracket.tournament.tournamentType
            ),
          };
        }),
    };
  }, [rawBracketData, userSelectionsData]);

  return {
    data,
    isFetching,
    isLoading,
    userSelectionsData,
  };
};
