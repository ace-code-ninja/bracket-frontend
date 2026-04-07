import { CompetitionSlotsEnum } from '@/enums/competitionSlots.enum.ts';

import { ConferenceType, MatchType } from '@/@types/api.types.ts';
import { enabledLanguages } from '@/i18n.ts';

export type OptionStatusType =
  | 'selection'
  | 'none'
  | 'correct'
  | 'incorrect'
  | 'locked'
  | 'eliminated'
  | 'winner'; // match has a winner but user made no selection

export type StoreConferenceType = {
  rounds: { [key in CompetitionSlotsEnum]: MatchType[] };
} & ConferenceType;

type LocalizedGeneric<T extends string> = {
  [K in (typeof enabledLanguages)[number] as `${T}_${K}`]: string;
};
export type LocalizedName = LocalizedGeneric<'name'>;
