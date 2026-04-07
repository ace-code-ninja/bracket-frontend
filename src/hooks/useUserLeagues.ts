import { useMemo } from 'react';

import { useGetUserLeaguesQuery } from '@/api/leagues/getUserLeagues.ts';

export const useUserLeagues = () => {
  const { data, isError, isLoading, isFetching } = useGetUserLeaguesQuery();

  const leagues = useMemo(() => data?.leagues || [], [data]);

  const isUserLeaguesExists = useMemo(() => leagues.length > 0, [leagues]);

  return { data, isError, isLoading, leagues, isUserLeaguesExists, isFetching };
};
