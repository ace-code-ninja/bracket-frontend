import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/api/api-client.config.ts';
import { MutationConfig } from '@/api/react-query.config.ts';

export const removeUserFromLeagueSchema = z.object({
  userId: z.string(),
  leagueId: z.number(),
});

type RemoveUserFromLeagueParams = z.infer<typeof removeUserFromLeagueSchema>;

const removeUserFromLeague = async ({
  userId,
  leagueId,
}: RemoveUserFromLeagueParams): Promise<{ success: boolean }> => {
  return await api.delete(`/leagues/${leagueId}/user`, {
    data: {
      userId,
    },
  });
};

type RemoveUserOptions = {
  mutationConfig?: MutationConfig<typeof removeUserFromLeague>;
};

export const useRemoveUserFromLeagueMutation = (
  options?: RemoveUserOptions
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (params: RemoveUserFromLeagueParams) =>
      removeUserFromLeague(params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userLeagues'] });
    },
    ...options,
  });
};
