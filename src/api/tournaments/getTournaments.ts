import { api } from '@/api/api-client.config';

import { env } from '@/config/env';

import { TournamentTypeEnum } from '@/enums/tournamentType.enum.ts';

import { TournamentResponse } from '@/@types/api.types';

export const getTournaments = async ({
  leagueId = 1,
  ...params
}: {
  leagueId?: number;
  tournamentType: TournamentTypeEnum;
  offset?: number;
  limit?: number;
}): Promise<TournamentResponse> => {
  return await api.get(`/leagues/${leagueId}/tournaments`, {
    params,
  });
};
