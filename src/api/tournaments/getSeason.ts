import { infiniteQueryOptions, useInfiniteQuery } from '@tanstack/react-query';

import { QueryConfig } from '@/api/react-query.config.ts';
import { getTournaments } from '@/api/tournaments/getTournaments';

import { env } from '@/config/env.ts';

import { TournamentTypeEnum } from '@/enums/tournamentType.enum.ts';

const getInfiniteSeasonQueryOptions = ({ leagueId }: { leagueId: number }) => {
  return infiniteQueryOptions({
    queryKey: ['season', `season-league-${leagueId}`],
    queryFn: () =>
      getTournaments({ leagueId, tournamentType: TournamentTypeEnum.SEASON }),
    getNextPageParam: () => 0,
    initialPageParam: 0,
  });
};

type UseSeasonOptions = {
  leagueId?: number;
  queryConfig?: QueryConfig<typeof getTournaments>;
};

export const useInfiniteSeason = (options?: UseSeasonOptions) => {
  const { leagueId = 1 } = options ?? {};
  return useInfiniteQuery({
    ...getInfiniteSeasonQueryOptions({ leagueId }),
  });
};
