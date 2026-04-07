import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/api/api-client.config.ts';
import { MutationConfig } from '@/api/react-query.config.ts';

export const leaveLeagueSchema = z.object({
  leagueId: z.number(),
});

type LeagueLeaveBody = z.infer<typeof leaveLeagueSchema>;

const leaveLeague = async (
  body: LeagueLeaveBody
): Promise<{ success: boolean }> => {
  return await api.post(`/leagues/leave`, body);
};

type LeaveLeagueMutationOptions = {
  mutationConfig?: MutationConfig<typeof leaveLeague>;
};

export const useLeaveLeagueMutation = (
  options?: LeaveLeagueMutationOptions
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: leaveLeague,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userLeagues'] });
    },
    ...options,
  });
};
