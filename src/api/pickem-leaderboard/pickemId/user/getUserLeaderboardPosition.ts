import { queryOptions, useQuery } from '@tanstack/react-query';

//* Api Imports
import { api } from '@/api/api-client.config.ts';
//* Query Config
import { QueryConfig } from '@/api/react-query.config';

import { GetUserLeaderboardPositionResponse } from '@/@types/api.types.ts';

//* Types

export const getUserLeaderboardPosition = ({
  contestId,
}: {
  contestId: number;
}): Promise<GetUserLeaderboardPositionResponse> => {
  return api.get(`/pickem-leaderboard/${contestId}/user`);
};

export const getUserLeaderboardPositionQueryOptions = (contestId: number) => {
  return queryOptions({
    queryKey: ['contest-leaderboard-user', contestId],
    queryFn: () => getUserLeaderboardPosition({ contestId }),
  });
};

type UseUserLeaderboardPositionOptions = {
  contestId: number;
  queryConfig?: QueryConfig<typeof getUserLeaderboardPositionQueryOptions>;
};

export const useUserLeaderboardPosition = ({
  contestId,
  queryConfig,
}: UseUserLeaderboardPositionOptions) => {
  return useQuery({
    ...getUserLeaderboardPositionQueryOptions(contestId),
    ...queryConfig,
    enabled: !!contestId,
  });
};
