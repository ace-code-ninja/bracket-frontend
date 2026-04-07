import { useQuery } from '@tanstack/react-query';

import { api } from '@/api/api-client.config.ts';
import { QueryConfig } from '@/api/react-query.config.ts';

import {
  GetCurrentUserLeaderboardPositionParams,
  GetUserLeaderboardPositionResponse,
} from '@/@types/api.types.ts';

const getUserPosition = async ({
  tournamentId,
  leagueId,
}: GetCurrentUserLeaderboardPositionParams): Promise<GetUserLeaderboardPositionResponse> => {
  return await api.get(
    `/league/${leagueId}/tournament/${tournamentId}/leaderboard-user`
  );
};

const getUserPositionQueryOptions = (
  params: GetCurrentUserLeaderboardPositionParams
) => {
  return {
    queryKey: ['getUserPosition', params],
    queryFn: () => getUserPosition(params),
  };
};

type UseGetUserPositionOptions = {
  tournamentId: number;
  leagueId: number;
  queryConfig?: QueryConfig<typeof getUserPositionQueryOptions>;
};

export const useGetUserPosition = ({
  tournamentId,
  leagueId,
  queryConfig,
}: UseGetUserPositionOptions) => {
  return useQuery<GetUserLeaderboardPositionResponse>({
    ...getUserPositionQueryOptions({ tournamentId, leagueId }),
    ...queryConfig,
    enabled: !!tournamentId && !!leagueId,
  });
};
