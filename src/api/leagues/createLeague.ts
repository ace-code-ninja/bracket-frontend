import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { api } from '@/api/api-client.config';
import { MutationConfig } from '@/api/react-query.config';

export const createLeagueSchema = z.object({
  title: z.string({ required_error: 'Title is required' }).min(3).max(100),
});

type RequestBody = z.infer<typeof createLeagueSchema>;

const createLeague = async (body: RequestBody): Promise<{ code: string }> => {
  return await api.post('/leagues', body);
};

type CreateLeagueMutationOptions = {
  mutationConfig?: MutationConfig<typeof createLeague>;
};

export const useCreateLeagueMutation = (
  options?: CreateLeagueMutationOptions
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createLeague,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userLeagues'] });
    },
    ...options,
  });
};
