import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/api/api-client.config.ts';

import { League } from '@/@types/api.types.ts';

export const getLeagueSchema = z.object({
  leagueId: z.string(),
});
type GetLeagueById = z.infer<typeof getLeagueSchema>;

const getLeagueById = async ({
  leagueId,
}: GetLeagueById): Promise<{ league: League }> => {
  return await api.get(`/leagues/${leagueId}`);
};

const getLeagueByIdQueryOptions = (options: GetLeagueById) => {
  return {
    queryKey: ['leagueById', options],
    queryFn: () => getLeagueById(options),
    enabled: !!options.leagueId,
  };
};

export const useGetLeagueByIdQuery = (options: GetLeagueById) => {
  return useQuery<{ league: League }>({
    ...getLeagueByIdQueryOptions(options),
  });
};
