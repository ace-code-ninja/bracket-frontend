import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/api/api-client.config';
import { MutationConfig } from '@/api/react-query.config';

export const deleteLeagueSchema = z.object({
  leagueId: z.number().int().positive(),
});

type DeleteLeague = z.infer<typeof deleteLeagueSchema>;

const deleteLeague = async ({
  leagueId,
}: DeleteLeague): Promise<{ success: boolean }> => {
  return await api.delete(`/leagues/${leagueId}`);
};

type DeleteLeagueOptions = {
  mutationConfig?: MutationConfig<typeof deleteLeague>;
};

export const useDeleteLeagueMutation = (options?: DeleteLeagueOptions) => {
  const queryClient = useQueryClient();
  const { mutationConfig } = options || {};
  const { ...restConfig } = mutationConfig || {};
  return useMutation({
    mutationFn: ({ leagueId }: { leagueId: number }) =>
      deleteLeague({ leagueId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userLeagues'] });
    },
    ...restConfig,
    ...options,
  });
};
