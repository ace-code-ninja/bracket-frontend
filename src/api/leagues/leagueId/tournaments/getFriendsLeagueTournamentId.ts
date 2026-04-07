import { useQuery } from '@tanstack/react-query';

import { api } from '@/api/api-client.config.ts';
import { QueryConfig } from '@/api/react-query.config.ts';

import { TournamentTypeEnum } from '@/enums/tournamentType.enum.ts';

import {
  GetFriendsLeagueTournamentIdParams,
  TournamentResponse,
} from '@/@types/api.types.ts';

const getFriendsLeagueTournamentId = async ({
  leagueId,
  tournamentType,
}: GetFriendsLeagueTournamentIdParams): Promise<TournamentResponse> => {
  return await api.get(
    `/leagues/${leagueId}/tournaments?tournamentType=${tournamentType}`
  );
};

const getFriendsLeagueTournamentIdQueryOptions = (
  leagueId: number,
  tournamentType: TournamentTypeEnum
) => {
  return {
    queryKey: ['friends-league-tournament-id', `${leagueId}-${tournamentType}`],
    queryFn: () => getFriendsLeagueTournamentId({ leagueId, tournamentType }),
    enabled: !!leagueId && !!tournamentType,
  };
};

type UseFriendsLeagueTournamentIdOptions = {
  leagueId: number;
  tournamentType: TournamentTypeEnum;
  queryConfig?: QueryConfig<typeof getFriendsLeagueTournamentIdQueryOptions>;
};

export const useGetFriendsLeagueTournamentId = ({
  leagueId,
  tournamentType,
  queryConfig,
}: UseFriendsLeagueTournamentIdOptions) => {
  return useQuery({
    ...getFriendsLeagueTournamentIdQueryOptions(leagueId, tournamentType),
    ...queryConfig,
  });
};
