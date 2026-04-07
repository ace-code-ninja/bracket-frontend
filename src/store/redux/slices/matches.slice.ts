import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import { CompetitionSlotsEnum } from '@/enums/competitionSlots.enum.ts';

import {
  SlotsArr,
  isAwayTeamInSelections,
  isHomeTeamInSelections,
  nullifyAwayTeamMatch,
  nullifyHomeTeamMatch,
  resetNeededMatchInMatchesByMatchId,
  setNewBodyForAwayTeamMatch,
  setNewBodyForHomeTeamMatch,
  setTeamInNeededSlotNextMatch,
} from '@/utils/bracket.util';
import { isExist } from '@/utils/common.util';

import {
  BracketSettingType,
  MatchSelectionType,
  MatchType,
} from '@/@types/api.types.ts';
import { StoreConferenceType } from '@/@types/custom.types.ts';

export type SetSelectionType = Pick<
  MatchSelectionType,
  'matchId' | 'winnerTeamId'
>;

type BracketInitialState = {
  initialSelections: MatchSelectionType[];
  selections: Partial<MatchSelectionType>[];

  selectedConferenceId: number | null; // Uses for filling matches
  selectedRoundId: number | null;
  conferences: StoreConferenceType[];
  initialConferences: StoreConferenceType[];
  matches: MatchType[];
  initialMatches: MatchType[];
  tabIndex: number;
  lastFilledSlot:
    | {
        conferenceId: number;
        slot: string;
      }
    | undefined;
  tiebreakerValue: number;
  bracketSetting: BracketSettingType | undefined;
  isBracketEnabled: boolean; // Enabled for selections
};

export type BracketId = string;

export type CompetitionKey = BracketId;

export type MatchesInitialStateType = Record<BracketId, BracketInitialState>;

const createInitialBracketState = (): BracketInitialState => ({
  initialSelections: [],
  selections: [],

  selectedConferenceId: null,
  selectedRoundId: null,
  conferences: [],
  initialConferences: [],
  matches: [],
  initialMatches: [],
  tabIndex: 0,
  lastFilledSlot: undefined,
  tiebreakerValue: 0,
  bracketSetting: undefined,
  isBracketEnabled: false,
});

const ensureBracketState = (
  state: MatchesInitialStateType,
  bracketId: BracketId
) => {
  if (!state[bracketId]) {
    state[bracketId] = createInitialBracketState();
  }
  return state[bracketId];
};

const initialState: MatchesInitialStateType = {};

const matchesSlice = createSlice({
  name: 'matches',
  initialState,
  reducers: {
    SET_SELECTED_CONFERENCE_ID(
      state,
      action: PayloadAction<{ competition: BracketId; data: number }>
    ) {
      const { competition, data } = action.payload;
      ensureBracketState(state, competition).selectedConferenceId = data;
    },
    SET_SELECTED_ROUND_ID(
      state,
      action: PayloadAction<{ competition: BracketId; data: number }>
    ) {
      const { competition, data } = action.payload;
      ensureBracketState(state, competition).selectedRoundId = data;
    },
    // New logic for separate brackets
    SET_INITIAL_SELECTIONS_BY_COMPETITION(
      state,
      action: PayloadAction<{
        competition: BracketId;
        data: MatchSelectionType[];
      }>
    ) {
      const { competition, data } = action.payload;
      const bracketState = ensureBracketState(state, competition);
      bracketState.initialSelections = data;
      bracketState.selections = data;
    },
    SET_CONFERENCES(
      state,
      action: PayloadAction<{
        competition: BracketId;
        data: StoreConferenceType[];
      }>
    ) {
      const { competition, data } = action.payload;
      const bracketState = ensureBracketState(state, competition);
      bracketState.conferences = data;
      bracketState.initialConferences = data;
    },
    SET_MATCHES(
      state,
      action: PayloadAction<{ competition: BracketId; data: MatchType[] }>
    ) {
      const { competition, data } = action.payload;
      const bracketState = ensureBracketState(state, competition);
      bracketState.matches = data;
      bracketState.initialMatches = data;

      // Auto-advance winning teams and remove losing teams from future rounds
      data.forEach((match) => {
        if (match.winnerTeamId) {
          // Determine the losing team
          const losingTeamId =
            match.homeTeamId === match.winnerTeamId
              ? match.awayTeamId
              : match.homeTeamId;

          // Remove losing team from all future rounds
          if (losingTeamId) {
            matchesSlice.caseReducers.DELETE_TEAM_FROM_MATCH(state, {
              payload: {
                competition,
                data: {
                  matchId: match.matchId,
                  winnerTeamId: losingTeamId,
                },
              },
              type: 'matches/DELETE_TEAM_FROM_MATCH',
            });
          }

          // Advance winning team to next round
          matchesSlice.caseReducers.SET_TEAM_INTO_NEXT_ROUND(state, {
            payload: {
              competition,
              data: {
                matchId: match.matchId,
                winnerTeamId: match.winnerTeamId,
              },
            },
            type: 'matches/SET_TEAM_INTO_NEXT_ROUND',
          });
        }
      });
    },
    SET_TAB_INDEX(
      state,
      action: PayloadAction<{ competition: BracketId; data: number }>
    ) {
      const { competition, data } = action.payload;
      ensureBracketState(state, competition).tabIndex = data;
    },
    SET_MATCH(
      state,
      action: PayloadAction<{ competition: BracketId; data: MatchType }>
    ) {
      const { competition, data } = action.payload;
      const bracketState = ensureBracketState(state, competition);
      const neededMatch = bracketState.matches.find(
        (x) => x.matchId === data.matchId
      );
      if (neededMatch) {
        bracketState.matches = resetNeededMatchInMatchesByMatchId(
          bracketState.matches,
          data
        );
      }
    },
    CLEAR_BRACKET(state, action: PayloadAction<{ competition: BracketId }>) {
      const { competition } = action.payload;
      const bracketState = ensureBracketState(state, competition);
      bracketState.conferences = bracketState.initialConferences;
      bracketState.matches = bracketState.initialMatches;
      bracketState.lastFilledSlot = undefined;
      bracketState.tiebreakerValue = 0;
      bracketState.selections = bracketState.initialSelections;
    },
    SET_TIEBREAKER_VALUE(
      state,
      action: PayloadAction<{ competition: BracketId; data: number }>
    ) {
      const { competition, data } = action.payload;
      ensureBracketState(state, competition).tiebreakerValue = data;
    },
    SET_BRACKET_SETTING(
      state,
      action: PayloadAction<{
        competition: BracketId;
        data: BracketSettingType;
      }>
    ) {
      const { competition, data } = action.payload;
      ensureBracketState(state, competition).bracketSetting = data;
    },
    SET_IS_BRACKET_ENABLED(
      state,
      action: PayloadAction<{ competition: BracketId; isEnabled: boolean }>
    ) {
      const { competition, isEnabled } = action.payload;
      ensureBracketState(state, competition).isBracketEnabled = isEnabled;
    },
    SET_LAST_FILLED_SLOT(
      state,
      action: PayloadAction<{
        competition: BracketId;
        data: { slot: string; conferenceId?: number };
      }>
    ) {
      const { competition, data } = action.payload;
      const bracketState = ensureBracketState(state, competition);
      bracketState.lastFilledSlot = {
        conferenceId:
          data?.conferenceId || (bracketState.selectedConferenceId as number),
        slot: data?.slot,
      };
    },
    DELETE_TEAM_FROM_MATCH(
      state,
      action: PayloadAction<{
        competition: BracketId;
        data: SetSelectionType;
      }>
    ) {
      const { competition, data } = action.payload;
      const { matchId, winnerTeamId } = data;

      const bracketState = ensureBracketState(state, competition);

      const foundMatch = bracketState.matches.find(
        (x) => x.matchId === matchId
      );
      const currSlot = foundMatch?.slot?.[0] as string;
      const currSlotIdx = SlotsArr.findIndex(
        (x) => x === String(currSlot ?? '')
      );

      // This needs to remove selected team from all matches array
      bracketState.matches = bracketState.matches.map((m) => {
        const matchSlotIdx = SlotsArr.findIndex(
          (x) => x === String(m?.slot?.[0] ?? '')
        );
        if (
          matchSlotIdx >= 0 &&
          currSlotIdx >= 0 &&
          matchSlotIdx < currSlotIdx
        ) {
          if (isHomeTeamInSelections(winnerTeamId, m)) {
            return nullifyHomeTeamMatch(m);
          } else if (isAwayTeamInSelections(winnerTeamId, m)) {
            return nullifyAwayTeamMatch(m);
          } else return m;
        }
        return m;
      });

      // This needs to remove selected team from all next rounds in conferences
      bracketState.conferences.map((conference, idx) => {
        Object.entries(conference?.rounds || {}).map(([key, value]) => {
          const isClickedTeamExistsInMatch = value.some(
            (match) =>
              isHomeTeamInSelections(winnerTeamId, match) ||
              isAwayTeamInSelections(winnerTeamId, match)
          );
          const keyIdx = SlotsArr.findIndex((x) => x === String(key ?? ''));
          if (
            keyIdx >= 0 &&
            currSlotIdx >= 0 &&
            keyIdx < currSlotIdx &&
            isClickedTeamExistsInMatch
          ) {
            bracketState.conferences[idx].rounds[key as CompetitionSlotsEnum] =
              value.map((match) => {
                if (isHomeTeamInSelections(winnerTeamId, match)) {
                  return nullifyHomeTeamMatch(match);
                } else if (isAwayTeamInSelections(winnerTeamId, match)) {
                  return nullifyAwayTeamMatch(match);
                } else return match;
              });
          }
        });
      });

      // This needs to remove selected team from all selections in the next rounds
      bracketState.selections = bracketState.selections
        .map((s) => {
          const match = bracketState.matches.find(
            (m) => m.matchId === s.matchId
          );
          const matchSlotKey = String(match?.slot?.[0] ?? '');
          const currSlotKey = String(currSlot ?? '');
          const matchSlotIdx = SlotsArr.findIndex((x) => x === matchSlotKey);
          const currSlotIdx = SlotsArr.findIndex((x) => x === currSlotKey);
          if (
            match?.slot &&
            matchSlotIdx >= 0 &&
            currSlotIdx >= 0 &&
            matchSlotIdx < currSlotIdx &&
            s.winnerTeamId === winnerTeamId
          )
            return;
          return s;
        })
        .filter(Boolean) as Partial<MatchSelectionType>[];
    },
    SET_TEAM_INTO_NEXT_ROUND(
      state,
      action: PayloadAction<{
        competition: CompetitionKey;
        data: SetSelectionType;
      }>
    ) {
      const { competition, data } = action.payload;
      ensureBracketState(state, competition);
      const { matchId, winnerTeamId } = data;
      const foundMatch = state[competition].matches.find(
        (m) => m.matchId === matchId
      );
      // Find the first letter of slot
      const slotOfFoundMatch = foundMatch?.slot?.[0];
      //Find index of current slot in alphabet arr
      const idxOfCurrSlot = SlotsArr.findIndex((x) => x === slotOfFoundMatch);
      //Extract number from current slot position
      const posOfCurrSlot = Number(foundMatch?.slot?.match(/(\d+)/)?.[0]);

      //Find a prev slot letter for a selected team
      const prevSlot = idxOfCurrSlot >= 0 ? SlotsArr[idxOfCurrSlot - 1] : null;
      //Every prev letter in grid has (current letter / 2) matches;
      //Match.ceil is needed here to be sure that as exp F:31 will move to the E:16.
      const isSemifinalTransition =
        slotOfFoundMatch === CompetitionSlotsEnum.C &&
        prevSlot === CompetitionSlotsEnum.B;
      const posOfPrevSlot = isSemifinalTransition
        ? posOfCurrSlot % 2 === 0
          ? 2
          : 1
        : Math.ceil(posOfCurrSlot / 2);

      if (prevSlot) {
        state[competition].conferences = state[competition].conferences.map(
          (conf) => {
            const lastFilledSlotInConference = Object.keys(conf.rounds)
              .map((k) =>
                conf.rounds[k as CompetitionSlotsEnum]?.length ? k : undefined
              )
              .find(Boolean);

            const foundNextStageConference = state[
              competition
            ].conferences.find(
              (conf) =>
                Object.keys(conf?.rounds).filter(
                  (round) =>
                    conf?.rounds[round as CompetitionSlotsEnum].length &&
                    lastFilledSlotInConference &&
                    round < lastFilledSlotInConference
                ).length
            );
            const nextStageConfIdx = state[competition].conferences.findIndex(
              (c) => c.conferenceId === foundNextStageConference?.conferenceId
            );

            if (
              lastFilledSlotInConference &&
              prevSlot < lastFilledSlotInConference &&
              foundNextStageConference
            ) {
              const conferenceRounds = foundNextStageConference.rounds || {};
              for (const key in conferenceRounds) {
                if (key === prevSlot) {
                  conferenceRounds[key as CompetitionSlotsEnum] =
                    conferenceRounds[key as CompetitionSlotsEnum].map(
                      (match) => {
                        if (match.slot === `${prevSlot}:${posOfPrevSlot}`) {
                          let preparedBody;

                          if (isSemifinalTransition) {
                            const shouldBeHomeTeam =
                              (posOfPrevSlot === 1 && posOfCurrSlot === 3) ||
                              (posOfPrevSlot === 2 && posOfCurrSlot === 4);

                            const isAwayTeam =
                              winnerTeamId === foundMatch?.awayTeamId;

                            if (shouldBeHomeTeam) {
                              preparedBody = setNewBodyForHomeTeamMatch({
                                currentRoundMatch: match,
                                isAwayTeam,
                                prevRoundMatch: foundMatch!,
                              });
                            } else {
                              preparedBody = setNewBodyForAwayTeamMatch({
                                currentRoundMatch: match,
                                isAwayTeam,
                                prevRoundMatch: foundMatch!,
                              });
                            }
                          } else {
                            preparedBody = setTeamInNeededSlotNextMatch({
                              foundMatch,
                              winnerTeamId,
                              posOfCurrSlot,
                            });
                          }

                          matchesSlice.caseReducers.SET_MATCH(state, {
                            payload: {
                              ...action.payload,
                              data: {
                                ...match,
                                ...preparedBody,
                                conferenceId:
                                  foundNextStageConference?.conferenceId,
                              },
                            },
                            type: 'matches/SET_MATCH',
                          });
                          return {
                            ...match,
                            ...preparedBody,
                            conferenceId:
                              foundNextStageConference?.conferenceId,
                          };
                        }
                        return match;
                      }
                    );
                }
              }

              state[competition].conferences[nextStageConfIdx].rounds =
                conferenceRounds;
              return conf;
            } else if (
              conf.conferenceId === state[competition].selectedConferenceId
            ) {
              const conferenceRounds = conf.rounds || {};
              for (const key in conferenceRounds) {
                if (key === prevSlot) {
                  conferenceRounds[key as CompetitionSlotsEnum] =
                    conferenceRounds[key as CompetitionSlotsEnum].map(
                      (match) => {
                        if (match.slot === `${prevSlot}:${posOfPrevSlot}`) {
                          let preparedBody;

                          if (isSemifinalTransition) {
                            const shouldBeHomeTeam =
                              (posOfPrevSlot === 1 && posOfCurrSlot === 3) ||
                              (posOfPrevSlot === 2 && posOfCurrSlot === 4);

                            const isAwayTeam =
                              winnerTeamId === foundMatch?.awayTeamId;

                            if (shouldBeHomeTeam) {
                              preparedBody = setNewBodyForHomeTeamMatch({
                                currentRoundMatch: match,
                                isAwayTeam,
                                prevRoundMatch: foundMatch!,
                              });
                            } else {
                              preparedBody = setNewBodyForAwayTeamMatch({
                                currentRoundMatch: match,
                                isAwayTeam,
                                prevRoundMatch: foundMatch!,
                              });
                            }
                          } else {
                            preparedBody = setTeamInNeededSlotNextMatch({
                              foundMatch,
                              winnerTeamId,
                              posOfCurrSlot,
                            });
                          }

                          matchesSlice.caseReducers.SET_MATCH(state, {
                            payload: {
                              competition,
                              data: { ...match, ...preparedBody },
                            },
                            type: 'matches/SET_MATCH',
                          });
                          return { ...match, ...preparedBody };
                        }
                        return match;
                      }
                    );
                  matchesSlice.caseReducers.SET_LAST_FILLED_SLOT(state, {
                    payload: { competition, data: { slot: key } },
                    type: 'matches/SET_LAST_FILLED_SLOT',
                  });
                }
              }
              return { ...conf, rounds: conferenceRounds };
            }
            return conf;
          }
        );
      }
    },
    CHANGE_TEAM_IN_NEXT_ROUNDS(
      state,
      action: PayloadAction<{
        competition: CompetitionKey;
        data: SetSelectionType;
        foundMatchSelection: Partial<MatchSelectionType> | undefined;
      }>
    ) {
      const { competition, data, foundMatchSelection } = action.payload;
      ensureBracketState(state, competition);
      const { matchId, winnerTeamId } = data;
      const foundMatch = state[competition].matches.find(
        (x) => x.matchId === matchId
      );
      const currSlot = foundMatch?.slot?.[0] as string;
      const currSlotIdx = SlotsArr.findIndex(
        (x) => x === String(currSlot ?? '')
      );
      // This needs to remove selected team from all selections in next rounds
      const selections = [...state[competition].selections];
      state[competition].selections = selections
        .map((x) => {
          const match = state[competition].matches.find(
            (y) => y.matchId === x.matchId
          );
          const matchSlotIdx = SlotsArr.findIndex(
            (k) => k === String(match?.slot?.[0] ?? '')
          );
          if (x?.matchId === matchId) return { ...x, winnerTeamId };
          if (
            match?.slot &&
            matchSlotIdx >= 0 &&
            currSlotIdx >= 0 &&
            matchSlotIdx < currSlotIdx &&
            x.winnerTeamId === foundMatchSelection?.winnerTeamId
          )
            return;
          return x;
        })
        .filter(Boolean) as Partial<MatchSelectionType>[];

      // This needs to remove selected team from all next rounds in conferences
      state[competition].conferences.map((conference, idx) => {
        Object.entries(conference?.rounds || {}).map(([key, value]) => {
          const isClickedTeamExistsInMatch = value.some(
            (x) =>
              isHomeTeamInSelections(foundMatchSelection?.winnerTeamId, x) ||
              isAwayTeamInSelections(foundMatchSelection?.winnerTeamId, x)
          );
          const keyIdx = SlotsArr.findIndex((k) => k === String(key ?? ''));
          if (
            keyIdx >= 0 &&
            currSlotIdx >= 0 &&
            keyIdx < currSlotIdx &&
            isClickedTeamExistsInMatch
          ) {
            state[competition].conferences[idx].rounds[
              key as CompetitionSlotsEnum
            ] = value.map((x) => {
              if (
                isHomeTeamInSelections(foundMatchSelection?.winnerTeamId, x)
              ) {
                return nullifyHomeTeamMatch(x);
              } else if (
                isAwayTeamInSelections(foundMatchSelection?.winnerTeamId, x)
              ) {
                return nullifyAwayTeamMatch(x);
              } else {
                return x;
              }
            });
          }
        });
      });
    },

    // New logic for separate brackets
    SET_SELECTION_BY_COMPETITION(
      state,
      action: PayloadAction<{
        competition: CompetitionKey;
        data: SetSelectionType;
      }>
    ) {
      const { competition, data } = action.payload;
      ensureBracketState(state, competition);
      const { matchId, winnerTeamId } = data;
      const selections = [...state[competition].selections];

      const foundSelection = selections?.find(
        (x) => x.matchId === matchId && x.winnerTeamId === winnerTeamId
      );

      if (foundSelection) {
        // Case 1. Selection found in selections
        state[competition].selections = selections?.filter(
          (x) => x.matchId !== foundSelection?.matchId
        );
        matchesSlice.caseReducers.DELETE_TEAM_FROM_MATCH(state, {
          payload: action.payload,
          type: 'matches/DELETE_TEAM_FROM_MATCH',
        });
      } else {
        const foundMatchSelection = selections?.find(
          (selection) => selection?.matchId === matchId
        );

        if (foundMatchSelection && isExist(winnerTeamId)) {
          matchesSlice.caseReducers.SET_TEAM_INTO_NEXT_ROUND(state, {
            ...action,
            type: 'matches/SET_TEAM_INTO_NEXT_ROUND',
          });
          matchesSlice.caseReducers.CHANGE_TEAM_IN_NEXT_ROUNDS(state, {
            payload: { ...action.payload, foundMatchSelection },
            type: 'matches/CHANGE_TEAM_IN_NEXT_ROUNDS',
          });
          return;
        }

        if (isExist(winnerTeamId)) {
          state[competition].selections = [
            ...selections,
            { matchId, winnerTeamId },
          ];
          matchesSlice.caseReducers.SET_TEAM_INTO_NEXT_ROUND(state, {
            ...action,
            type: 'matches/SET_TEAM_INTO_NEXT_ROUND',
          });
        }
        return;
      }
    },
    //This needs to be a separate func to be sure that final conference will always fill after all other conferences, no matter final conference position in the conferences array
    FILL_FINAL_CONFERENCE_BY_PREDEFINED_SELECTIONS(
      state,
      action: PayloadAction<{ competition: CompetitionKey }>
    ) {
      const { competition } = action.payload;
      ensureBracketState(state, competition);

      const finalConferenceIdx = state[competition].conferences.findIndex(
        (conf) => conf.rounds['A'].length
      );
      const conferenceRounds = {
        ...state[competition].conferences[finalConferenceIdx]?.rounds,
      };
      Object.keys(conferenceRounds)
        .reverse()
        .map((roundKey) => {
          const indexOfCurrentRound = SlotsArr.findIndex((x) => x === roundKey);
          const prevRoundKey = SlotsArr[indexOfCurrentRound + 1];

          if (conferenceRounds[roundKey as CompetitionSlotsEnum].length) {
            conferenceRounds[roundKey as CompetitionSlotsEnum] =
              conferenceRounds[roundKey as CompetitionSlotsEnum].map(
                (currRoundMatch) => {
                  const currRoundMatchSlotNum = Number(
                    currRoundMatch.slot.match(/(\d+)/)?.[0]
                  );

                  let currRoundMatchCloned = { ...currRoundMatch };

                  if (
                    state[competition].initialSelections.find(
                      (initS) => initS.matchId === currRoundMatch.matchId
                    )
                  ) {
                    // For Final Four generation, enforce C->B pairings as:
                    // C:4 + C:2 -> B:2 and C:3 + C:1 -> B:1.
                    const isSemifinalRound =
                      roundKey === CompetitionSlotsEnum.B &&
                      prevRoundKey === CompetitionSlotsEnum.C;

                    if (isSemifinalRound) {
                      const isEvenTargetSlot = currRoundMatchSlotNum % 2 === 0;

                      const semifinalSourceMatches = state[competition].matches
                        .filter((x) => x.slot?.[0] === prevRoundKey)
                        .filter((match) => {
                          const matchSlotNum = Number(
                            match.slot.match(/(\d+)/)?.[0]
                          );
                          if (!matchSlotNum) return false;
                          const isEvenSourceSlot = matchSlotNum % 2 === 0;
                          return isEvenTargetSlot
                            ? isEvenSourceSlot
                            : !isEvenSourceSlot;
                        })
                        .sort((a, b) => {
                          const aSlotNum = Number(a.slot.match(/(\d+)/)?.[0]);
                          const bSlotNum = Number(b.slot.match(/(\d+)/)?.[0]);
                          return bSlotNum - aSlotNum;
                        });

                      semifinalSourceMatches.map((match, idx) => {
                        const foundMatchSelection = state[
                          competition
                        ].initialSelections.find(
                          (x) => x.matchId === match.matchId
                        );

                        if (!foundMatchSelection) return;

                        const isAwayTeam = isAwayTeamInSelections(
                          foundMatchSelection?.winnerTeamId,
                          match
                        );

                        if (idx === 0) {
                          currRoundMatchCloned = setNewBodyForHomeTeamMatch({
                            currentRoundMatch: currRoundMatchCloned,
                            isAwayTeam,
                            prevRoundMatch: match,
                          });
                          return;
                        }

                        currRoundMatchCloned = setNewBodyForAwayTeamMatch({
                          currentRoundMatch: currRoundMatchCloned,
                          isAwayTeam,
                          prevRoundMatch: match,
                        });
                      });
                    } else {
                      state[competition].matches
                        .filter((x) => x.slot?.[0] === prevRoundKey)
                        .map((matchExternal) => {
                          const matchExternalSlotNum = Number(
                            matchExternal.slot.match(/(\d+)/)?.[0]
                          );
                          // RM = RoundMatch
                          const isMatchExternalSlotNumEqualsToCurrRMSlotNum =
                            Math.ceil(matchExternalSlotNum / 2) ===
                            Number(currRoundMatchSlotNum);

                          if (isMatchExternalSlotNumEqualsToCurrRMSlotNum) {
                            const matchExternalInSelections = state[
                              competition
                            ].initialSelections.find(
                              (initS) => initS.matchId === matchExternal.matchId
                            );
                            if (matchExternalInSelections) {
                              const winnerTeamIdFromSelection =
                                matchExternalInSelections?.winnerTeamId;
                              const isAwayTeam = isAwayTeamInSelections(
                                winnerTeamIdFromSelection,
                                matchExternal
                              );
                              if (
                                matchExternalSlotNum / 2 !==
                                Number(currRoundMatchSlotNum)
                              ) {
                                currRoundMatchCloned =
                                  setNewBodyForAwayTeamMatch({
                                    currentRoundMatch: currRoundMatchCloned,
                                    isAwayTeam,
                                    prevRoundMatch: matchExternal,
                                  });
                                return;
                              }
                              currRoundMatchCloned = setNewBodyForHomeTeamMatch(
                                {
                                  currentRoundMatch: currRoundMatchCloned,
                                  isAwayTeam,
                                  prevRoundMatch: matchExternal,
                                }
                              );
                              return;
                            }
                            return;
                          }
                          return;
                        });
                    }
                    state[competition].matches =
                      resetNeededMatchInMatchesByMatchId(
                        state[competition].matches,
                        currRoundMatchCloned
                      );
                    return currRoundMatchCloned;
                  }
                  state[competition].matches =
                    resetNeededMatchInMatchesByMatchId(
                      state[competition].matches,
                      currRoundMatchCloned
                    );
                  return currRoundMatchCloned;
                }
              );
          }
        });
      if (finalConferenceIdx >= 0) {
        state[competition].conferences[finalConferenceIdx].rounds =
          conferenceRounds;
      }
    },
    FILL_MATCHES_BY_PREDEFINED_SELECTIONS(
      state,
      action: PayloadAction<{ competition: CompetitionKey }>
    ) {
      const { competition } = action.payload;
      ensureBracketState(state, competition);
      state[competition].conferences.map((conf) => {
        const currentConferenceIdx = state[competition].conferences.findIndex(
          (x) => x.conferenceId === conf.conferenceId
        );
        const conferenceRounds = {
          ...state[competition].conferences[currentConferenceIdx]?.rounds,
        };

        Object.keys(conferenceRounds).map(() => {
          for (const roundKey in conferenceRounds) {
            if (conferenceRounds[roundKey as CompetitionSlotsEnum].length) {
              const indexOfCurrentRound = SlotsArr.findIndex(
                (x) => x === roundKey
              );
              const prevRoundKey = SlotsArr[indexOfCurrentRound + 1];

              conferenceRounds[roundKey as CompetitionSlotsEnum] =
                conferenceRounds[roundKey as CompetitionSlotsEnum].map(
                  (currRoundMatch) => {
                    const currRoundMatchSlotNum = Number(
                      currRoundMatch.slot.match(/(\d+)/)?.[0]
                    );

                    let currRoundMatchCloned = { ...currRoundMatch };

                    if (
                      state[competition].initialSelections.find(
                        (initS) => initS.matchId === currRoundMatch.matchId
                      )
                    ) {
                      conferenceRounds[
                        prevRoundKey as CompetitionSlotsEnum
                      ].map((prevRoundMatch) => {
                        const prevRoundMatchSlotNum = Number(
                          prevRoundMatch.slot.match(/(\d+)/)?.[0]
                        );
                        // RM = RoundMatch
                        const isPrevRMSlotNumEqualsToCurrRMSlotNum =
                          Math.ceil(prevRoundMatchSlotNum / 2) ===
                          Number(currRoundMatchSlotNum);

                        if (isPrevRMSlotNumEqualsToCurrRMSlotNum) {
                          const prevRMInSelections = state[
                            competition
                          ].initialSelections.find(
                            (initS) => initS.matchId === prevRoundMatch.matchId
                          );
                          if (prevRMInSelections) {
                            const winnerTeamIdFromSelection =
                              prevRMInSelections?.winnerTeamId;
                            const isAwayTeam = isAwayTeamInSelections(
                              winnerTeamIdFromSelection,
                              prevRoundMatch
                            );

                            // Check if current match already has team data that differs from selection
                            const isHomePosition =
                              prevRoundMatchSlotNum / 2 ===
                              Number(currRoundMatchSlotNum);
                            const existingTeamId = isHomePosition
                              ? currRoundMatchCloned.homeTeamId
                              : currRoundMatchCloned.awayTeamId;

                            const selectedTeamId = isAwayTeam
                              ? prevRoundMatch.awayTeamId
                              : prevRoundMatch.homeTeamId;

                            // Only fill if no existing data OR existing data matches selection
                            if (
                              !existingTeamId ||
                              existingTeamId === selectedTeamId
                            ) {
                              if (
                                prevRoundMatchSlotNum / 2 !==
                                Number(currRoundMatchSlotNum)
                              ) {
                                currRoundMatchCloned =
                                  setNewBodyForAwayTeamMatch({
                                    currentRoundMatch: currRoundMatchCloned,
                                    isAwayTeam,
                                    prevRoundMatch: prevRoundMatch,
                                  });
                                return;
                              }
                              currRoundMatchCloned = setNewBodyForHomeTeamMatch(
                                {
                                  currentRoundMatch: currRoundMatchCloned,
                                  isAwayTeam,
                                  prevRoundMatch: prevRoundMatch,
                                }
                              );
                              return;
                            }
                            // Else: Skip filling, preserve API data
                            return;
                          }
                          return;
                        }
                        return;
                      });
                      state[competition].matches =
                        resetNeededMatchInMatchesByMatchId(
                          state[competition].matches,
                          currRoundMatchCloned
                        );
                      return currRoundMatchCloned;
                    }
                    state[competition].matches =
                      resetNeededMatchInMatchesByMatchId(
                        state[competition].matches,
                        currRoundMatchCloned
                      );
                    return currRoundMatchCloned;
                  }
                );
            }
          }
        });

        if (currentConferenceIdx >= 0) {
          state[competition].conferences[currentConferenceIdx].rounds =
            conferenceRounds;
        }
      });

      matchesSlice.caseReducers.FILL_FINAL_CONFERENCE_BY_PREDEFINED_SELECTIONS(
        state,
        action
      );
    },
    RANDOMIZE_CONFERENCE_SELECTIONS(
      state,
      action: PayloadAction<{
        competition: CompetitionKey;
        conferenceRounds: StoreConferenceType['rounds'];
      }>
    ) {
      const { competition, conferenceRounds } = action.payload;
      ensureBracketState(state, competition);
      let selections = competition ? [...state[competition].selections] : [];
      // set selections
      Object.keys(conferenceRounds)
        .reverse()
        .filter((k) => conferenceRounds[k as CompetitionSlotsEnum]?.length)
        .map((roundKey, idx, roundsKeys) => {
          const indexOfCurrentRound = SlotsArr.findIndex((x) => x === roundKey);

          const prevRoundKey = SlotsArr[indexOfCurrentRound - 1];
          conferenceRounds[roundKey as CompetitionSlotsEnum].map(
            (currRoundMatch) => {
              if (currRoundMatch.homeTeamId || currRoundMatch.awayTeamId) {
                if (idx === roundsKeys?.length - 1) {
                  const isSelectionExists = selections.some(
                    (x) => x.matchId === currRoundMatch.matchId
                  );
                  //   //Random logic val < 0.5 === away team, val > 0.5 && val <= 1 === home team
                  const isAwayTeam = Math.random() < 0.5;
                  if (isSelectionExists) {
                    selections = selections.map((s) =>
                      s.matchId === currRoundMatch.matchId
                        ? {
                            ...s,
                            winnerTeamId: isAwayTeam
                              ? currRoundMatch.awayTeamId
                              : currRoundMatch.homeTeamId,
                          }
                        : s
                    );
                  } else {
                    selections = [
                      ...selections,
                      {
                        matchId: currRoundMatch.matchId,
                        winnerTeamId: isAwayTeam
                          ? currRoundMatch.awayTeamId
                          : currRoundMatch.homeTeamId,
                      },
                    ];
                  }
                } else {
                  const currRoundMatchSlotNum = Number(
                    currRoundMatch.slot.match(/(\d+)/)?.[0]
                  );
                  const foundSelection = selections.find(
                    (x) => x.matchId === currRoundMatch.matchId
                  );
                  if (
                    conferenceRounds[prevRoundKey as CompetitionSlotsEnum]
                      ?.length
                  ) {
                    conferenceRounds[prevRoundKey as CompetitionSlotsEnum].map(
                      (prevRoundMatch) => {
                        const prevRoundMatchSlotNum = Number(
                          prevRoundMatch.slot.match(/(\d+)/)?.[0]
                        );
                        // RM = RoundMatch
                        const isCurrRMSlotNumEqualsToPrevRMSlotNum =
                          Math.ceil(currRoundMatchSlotNum / 2) ===
                          Number(prevRoundMatchSlotNum);
                        if (isCurrRMSlotNumEqualsToPrevRMSlotNum) {
                          if (
                            currRoundMatchSlotNum / 2 !==
                            Number(prevRoundMatchSlotNum)
                          ) {
                            if (foundSelection) {
                              selections = selections.map((s) =>
                                s.matchId === currRoundMatch.matchId
                                  ? {
                                      ...s,
                                      winnerTeamId: prevRoundMatch.awayTeamId,
                                    }
                                  : s
                              );
                              return;
                            }
                            selections = [
                              ...selections,
                              {
                                matchId: currRoundMatch.matchId,
                                winnerTeamId: prevRoundMatch.awayTeamId,
                              },
                            ];
                            return;
                          }
                          if (foundSelection) {
                            selections = selections.map((s) =>
                              s.matchId === currRoundMatch.matchId
                                ? {
                                    ...s,
                                    winnerTeamId: prevRoundMatch.homeTeamId,
                                  }
                                : s
                            );
                            return;
                          }
                          selections = [
                            ...selections,
                            {
                              matchId: currRoundMatch.matchId,
                              winnerTeamId: prevRoundMatch.homeTeamId,
                            },
                          ];
                          return;
                        }
                        return;
                      }
                    );
                  }
                }
              }
            }
          );
        });
      state[competition].selections = selections;
    },
    RANDOMIZE_MATCHES_IN_CONFERENCE(
      state,
      action: PayloadAction<{
        competition: CompetitionKey;
        conference: StoreConferenceType;
      }>
    ) {
      const { competition, conference } = action.payload;
      ensureBracketState(state, competition);
      const isFinalConference = conference.rounds['A'].length;

      const currentConferenceIdx = state[competition].conferences.findIndex(
        (x) => x.conferenceId === conference.conferenceId
      );
      const conferenceRounds = { ...conference?.rounds };
      Object.keys(conferenceRounds).map(() => {
        for (const roundKey in conferenceRounds) {
          const indexOfCurrentRound = SlotsArr.findIndex((x) => x === roundKey);
          const prevRoundKey = SlotsArr[indexOfCurrentRound + 1];
          if (conferenceRounds[roundKey as CompetitionSlotsEnum]?.length) {
            conferenceRounds[roundKey as CompetitionSlotsEnum] =
              conferenceRounds[roundKey as CompetitionSlotsEnum].map(
                (currRoundMatch) => {
                  const currRoundMatchSlotNum = Number(
                    currRoundMatch.slot.match(/(\d+)/)?.[0]
                  );
                  let currRoundMatchCloned = { ...currRoundMatch };

                  if (
                    isFinalConference ||
                    !currRoundMatch?.awayTeamId ||
                    !currRoundMatch?.homeTeamId
                  ) {
                    //Random logic val < 0.5 === away team, val > 0.5 && val <= 1 === home team
                    const isAwayTeam = Math.random() < 0.5;
                    if (
                      conferenceRounds[prevRoundKey as CompetitionSlotsEnum]
                        ?.length
                    ) {
                      conferenceRounds[
                        prevRoundKey as CompetitionSlotsEnum
                      ].map((prevRoundMatch) => {
                        const prevRoundMatchSlotNum = Number(
                          prevRoundMatch.slot.match(/(\d+)/)?.[0]
                        );
                        // RM = RoundMatch
                        const isPrevRMSlotNumEqualsToCurrRMSlotNum =
                          Math.ceil(prevRoundMatchSlotNum / 2) ===
                          Number(currRoundMatchSlotNum);
                        if (isPrevRMSlotNumEqualsToCurrRMSlotNum) {
                          if (
                            prevRoundMatchSlotNum / 2 !==
                            Number(currRoundMatchSlotNum)
                          ) {
                            currRoundMatchCloned = setNewBodyForAwayTeamMatch({
                              currentRoundMatch: currRoundMatchCloned,
                              isAwayTeam,
                              prevRoundMatch: prevRoundMatch,
                            });
                            return;
                          }
                          currRoundMatchCloned = setNewBodyForHomeTeamMatch({
                            currentRoundMatch: currRoundMatchCloned,
                            isAwayTeam,
                            prevRoundMatch: prevRoundMatch,
                          });
                          return;
                        }
                      });
                    }
                  }
                  state[competition].matches =
                    resetNeededMatchInMatchesByMatchId(
                      state[competition].matches,
                      currRoundMatchCloned
                    );
                  return currRoundMatchCloned;
                }
              );
          }
        }
      });
      if (currentConferenceIdx >= 0) {
        state[competition].conferences[currentConferenceIdx].rounds =
          conferenceRounds;
      }

      matchesSlice.caseReducers.RANDOMIZE_CONFERENCE_SELECTIONS(state, {
        payload: { ...action.payload, conferenceRounds },
        type: 'matches/RANDOMIZE_CONFERENCE_SELECTIONS',
      });
    },
    RANDOMIZE_TIEBREAKER_VALUE(
      state,
      action: PayloadAction<{ competition: CompetitionKey }>
    ) {
      const { competition } = action.payload;
      ensureBracketState(state, competition);
      if (!state[competition].tiebreakerValue) {
        const randomTiebreakerValue = Math.floor(Math.random() * 61) + 120;
        matchesSlice.caseReducers.SET_TIEBREAKER_VALUE(state, {
          payload: { ...action.payload, data: randomTiebreakerValue },
          type: 'matches/SET_TIEBREAKER_VALUE',
        });
      }
    },
    FILL_FINAL_CONFERENCE_BY_MATCHES(
      state,
      action: PayloadAction<{ competition: CompetitionKey }>
    ) {
      const { competition } = action.payload;
      ensureBracketState(state, competition);
      const finalConference = state[competition].conferences.find(
        (x) => x.rounds['A']?.length
      );

      if (finalConference) {
        const conferenceRounds = { ...finalConference.rounds };
        Object.keys(conferenceRounds).map((roundKey) => {
          conferenceRounds[roundKey as CompetitionSlotsEnum] = conferenceRounds[
            roundKey as CompetitionSlotsEnum
          ].map((currRoundMatch) => {
            let currRoundMatchCloned = { ...currRoundMatch };

            const indexOfCurrentRound = SlotsArr.findIndex(
              (x) => x === roundKey
            );
            const prevRoundKey = SlotsArr[indexOfCurrentRound + 1];
            const currRoundMatchSlotNum = Number(
              currRoundMatch.slot.match(/(\d+)/)?.[0]
            );

            // For Final Four generation, enforce C->B pairings as:
            // C:4 + C:2 -> B:2 and C:3 + C:1 -> B:1.
            const isSemifinalRound =
              roundKey === CompetitionSlotsEnum.B &&
              prevRoundKey === CompetitionSlotsEnum.C;

            if (isSemifinalRound) {
              const isEvenTargetSlot = currRoundMatchSlotNum % 2 === 0;

              const semifinalSourceMatches = state[competition].matches
                .filter((x) => x.slot?.[0] === prevRoundKey)
                .filter((match) => {
                  const matchSlotNum = Number(match.slot.match(/(\d+)/)?.[0]);
                  if (!matchSlotNum) return false;
                  const isEvenSourceSlot = matchSlotNum % 2 === 0;
                  return isEvenTargetSlot
                    ? isEvenSourceSlot
                    : !isEvenSourceSlot;
                })
                .sort((a, b) => {
                  const aSlotNum = Number(a.slot.match(/(\d+)/)?.[0]);
                  const bSlotNum = Number(b.slot.match(/(\d+)/)?.[0]);
                  return bSlotNum - aSlotNum;
                });

              semifinalSourceMatches.map((match, idx) => {
                const foundMatchSelection = state[competition].selections.find(
                  (x) => x.matchId === match.matchId
                );

                if (!foundMatchSelection) return;

                const isAwayTeam = isAwayTeamInSelections(
                  foundMatchSelection?.winnerTeamId,
                  match
                );

                if (idx === 0) {
                  currRoundMatchCloned = setNewBodyForHomeTeamMatch({
                    currentRoundMatch: currRoundMatchCloned,
                    isAwayTeam,
                    prevRoundMatch: match,
                  });
                  return;
                }

                currRoundMatchCloned = setNewBodyForAwayTeamMatch({
                  currentRoundMatch: currRoundMatchCloned,
                  isAwayTeam,
                  prevRoundMatch: match,
                });
              });
            } else {
              state[competition].matches
                .filter((x) => x.slot?.[0] === prevRoundKey)
                .map((match) => {
                  const foundMatchSelection = state[
                    competition
                  ].selections.find((x) => x.matchId === match.matchId);

                  const matchSlotNum = Number(match.slot.match(/(\d+)/)?.[0]);
                  const isMatchSlotNumEqualsToCurrRMSlotNum =
                    Math.ceil(matchSlotNum / 2) ===
                    Number(currRoundMatchSlotNum);
                  if (foundMatchSelection) {
                    if (isMatchSlotNumEqualsToCurrRMSlotNum) {
                      const isAwayTeam = isAwayTeamInSelections(
                        foundMatchSelection?.winnerTeamId,
                        match
                      );
                      if (matchSlotNum / 2 !== Number(currRoundMatchSlotNum)) {
                        currRoundMatchCloned = setNewBodyForAwayTeamMatch({
                          currentRoundMatch: currRoundMatchCloned,
                          isAwayTeam,
                          prevRoundMatch: match,
                        });
                        return;
                      }
                      currRoundMatchCloned = setNewBodyForHomeTeamMatch({
                        currentRoundMatch: currRoundMatchCloned,
                        isAwayTeam,
                        prevRoundMatch: match,
                      });
                      return;
                    }
                  }
                });
            }
            state[competition].matches = resetNeededMatchInMatchesByMatchId(
              state[competition].matches,
              currRoundMatchCloned
            );
            return currRoundMatchCloned;
          });
        });

        matchesSlice.caseReducers.RANDOMIZE_MATCHES_IN_CONFERENCE(state, {
          payload: {
            competition,
            conference: { ...finalConference, rounds: conferenceRounds },
          },
          type: 'matches/RANDOMIZE_MATCHES_IN_CONFERENCE',
        });

        matchesSlice.caseReducers.RANDOMIZE_TIEBREAKER_VALUE(state, action);
      }
    },
    RANDOMIZE_CURRENT_CONFERENCE(
      state,
      action: PayloadAction<{ competition: CompetitionKey }>
    ) {
      const { competition } = action.payload;
      ensureBracketState(state, competition);

      const selectedConference = state[competition].conferences.find(
        (x) => x.conferenceId === state[competition].selectedConferenceId
      );
      if (selectedConference) {
        const isFinalConference = !!selectedConference.rounds['A'].length;

        matchesSlice.caseReducers.RANDOMIZE_MATCHES_IN_CONFERENCE(state, {
          payload: { ...action.payload, conference: selectedConference },
          type: 'matches/RANDOMIZE_MATCHES_IN_CONFERENCE',
        });
        const keyWithLastMatch = Object.keys(selectedConference.rounds).find(
          (x) =>
            selectedConference.rounds[x as CompetitionSlotsEnum].length === 1
        );
        if (keyWithLastMatch) {
          const lastMatch =
            selectedConference.rounds[
              keyWithLastMatch as CompetitionSlotsEnum
            ].find(Boolean);
          const lastMatchInSelections = state[competition].selections.find(
            (selection) => selection.matchId === lastMatch?.matchId
          );
          if (lastMatchInSelections) {
            matchesSlice.caseReducers.SET_TEAM_INTO_NEXT_ROUND(state, {
              payload: {
                competition,
                data: {
                  matchId: lastMatchInSelections?.matchId ?? '',
                  winnerTeamId: lastMatchInSelections?.winnerTeamId ?? '',
                },
              },
              type: 'matches/SET_TEAM_INTO_NEXT_ROUND',
            });
          }
        }
        if (isFinalConference) {
          matchesSlice.caseReducers.RANDOMIZE_TIEBREAKER_VALUE(state, action);
        }
      }
    },
    RANDOMIZE_BRACKET(
      state,
      action: PayloadAction<{ competition: CompetitionKey }>
    ) {
      const { competition } = action.payload;
      ensureBracketState(state, competition);
      state[competition].conferences
        .filter((x) => !x.rounds['A'].length)
        .map((conference) => {
          matchesSlice.caseReducers.RANDOMIZE_MATCHES_IN_CONFERENCE(state, {
            payload: { ...action.payload, conference },
            type: 'matches/RANDOMIZE_MATCHES_IN_CONFERENCE',
          });
        });

      matchesSlice.caseReducers.FILL_FINAL_CONFERENCE_BY_MATCHES(state, action);
    },

    FULL_CLEAR_BRACKET_STORE(state) {
      Object.assign(state, initialState);
    },
    CLEAR_SELECTIONS(
      state,
      action: PayloadAction<{ competition: CompetitionKey }>
    ) {
      const { competition } = action.payload;
      ensureBracketState(state, competition);
      state[competition].selections = [];
    },
  },
});

export default matchesSlice.reducer;
export const {
  SET_SELECTED_CONFERENCE_ID,
  SET_SELECTED_ROUND_ID,
  SET_CONFERENCES,
  SET_MATCHES,
  SET_TAB_INDEX,
  FILL_MATCHES_BY_PREDEFINED_SELECTIONS,
  CLEAR_BRACKET,
  RANDOMIZE_BRACKET,
  SET_TIEBREAKER_VALUE,
  SET_BRACKET_SETTING,
  SET_IS_BRACKET_ENABLED,
  RANDOMIZE_CURRENT_CONFERENCE,
  FULL_CLEAR_BRACKET_STORE,

  // New logic for separate brackets
  SET_INITIAL_SELECTIONS_BY_COMPETITION,
  SET_SELECTION_BY_COMPETITION,
  CLEAR_SELECTIONS,
} = matchesSlice.actions;
