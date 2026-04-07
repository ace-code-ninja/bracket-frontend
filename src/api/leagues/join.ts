import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/api/api-client.config';
import { MutationConfig } from '@/api/react-query.config.ts';

export const joinLeagueSchema = z.object({
  code: z.string().length(6),
});

type JoinLeague = z.infer<typeof joinLeagueSchema>;

const joinLeague = async (body: JoinLeague): Promise<{ success: boolean }> => {
  return await api.post('/leagues/join', body);
};

type UseJoinLeagueOptions = {
  mutationConfig?: MutationConfig<typeof joinLeague>;
};

export const useJoinLeagueMutation = ({
  mutationConfig,
}: UseJoinLeagueOptions) => {
  const queryClient = useQueryClient();

  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ['userLeagues'] });
      onSuccess?.(...args);
    },
    ...restConfig,
    mutationFn: joinLeague,
  });
};
