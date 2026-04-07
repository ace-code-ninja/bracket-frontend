import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/api/api-client.config';
import { QueryConfig } from '@/api/react-query.config';

export const checkLeagueNameSchema = z.object({
  name: z.string().min(1).max(100),
});
//* Request data
export type CheckLeagueNameBody = z.infer<typeof checkLeagueNameSchema>;

//* API call
const checkLeagueName = async ({
  name,
}: CheckLeagueNameBody): Promise<{ exists: boolean }> => {
  return await api.get(`/league-name/exists?title=${name}`);
};

// * Options
const checkLeagueNameQueryOptions = ({ name }: CheckLeagueNameBody) => {
  return {
    queryKey: ['checkLeagueName', name],
    queryFn: () => checkLeagueName({ name }),
    enabled: Boolean(name),
  };
};

type UseCheckLeagueNameOptions = {
  name: string;
  queryConfig?: QueryConfig<typeof checkLeagueNameQueryOptions>;
};

//* Hook
export const useCheckLeagueName = ({
  name,
  queryConfig,
}: UseCheckLeagueNameOptions) => {
  return useQuery({
    ...checkLeagueNameQueryOptions({ name }),
    ...queryConfig,
  });
};
