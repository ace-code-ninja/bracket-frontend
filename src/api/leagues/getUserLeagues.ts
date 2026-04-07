import { useQuery } from '@tanstack/react-query';

import { QueryConfig } from '@/api/react-query.config.ts';

import { CompetitionTypeEnum } from '@/enums/competition.enum.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';

import { GetUserLeaguesResponse } from '@/@types/api.types.ts';

interface GetUserLeaguesParams {
  competition?: CompetitionTypeEnum;
}

const getUserLeagues = async ({
  competition = CompetitionTypeEnum.men,
}: GetUserLeaguesParams): Promise<GetUserLeaguesResponse> => {
  return Promise.resolve({
    leagues: [],
    total: 0,
  });
};

const getUserLeaguesQueryOptions = (competition?: CompetitionTypeEnum) => {
  return {
    queryKey: ['userLeagues', competition],
    queryFn: () => getUserLeagues({ competition }),
  };
};

type UseGetUserLeaguesOptions = {
  queryConfig?: QueryConfig<typeof getUserLeagues>;
  competition?: CompetitionTypeEnum;
};

export const useGetUserLeaguesQuery = (options?: UseGetUserLeaguesOptions) => {
  const { jwt } = useAuthStore();

  return useQuery<GetUserLeaguesResponse>({
    ...getUserLeaguesQueryOptions(options?.competition),
    enabled: !!jwt,
  });
};
