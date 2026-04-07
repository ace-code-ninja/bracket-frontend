import { useMutation, useQueryClient } from '@tanstack/react-query';

import { api } from '@/api/api-client.config.ts';
import { MutationConfig } from '@/api/react-query.config.ts';

import { ApiTagsEnum } from '@/enums/apiTags.enum.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';

import { CreateSelectionsReqBodyV2 } from './types';

type CreateSelectionsParams = CreateSelectionsReqBodyV2 & {
  bracketId?: string;
};

const createSelections = ({ bracketId, ...data }: CreateSelectionsParams) =>
  api.post('/user-selection', data, {
    params: {
      bracketId,
    },
  });

type UseCreateSelectionsOptions = {
  mutationConfig?: MutationConfig<typeof createSelections>;
};

const useCreateSelectionOptions = () => {
  const { auth } = useAuthStore();
  const queryClient = useQueryClient();

  return {
    queryKey: ['selections'],
    mutationFn: createSelections,
    providesTags: [ApiTagsEnum.USER_SELECTIONS],
    enabled: !!auth?.accessToken,
    onSuccess: (resp: any, _variables: any, _context: any) => {
      queryClient.invalidateQueries({
        queryKey: ['selections'],
      });
    },
    onError: (error: any, _variables: any, _context: any) => {
      console.error('Error creating selections:', error);
    },
  };
};

export const useCreateSelectionsMutation = ({
  mutationConfig,
}: UseCreateSelectionsOptions = {}) => {
  const defaultOptions = useCreateSelectionOptions();
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};

  return useMutation({
    ...defaultOptions,
    ...restConfig,
    onSuccess: (data, variables, context) => {
      defaultOptions.onSuccess?.(data, variables, context);
      onSuccess?.(data, variables, context);
    },
    onError: (error, variables, context) => {
      defaultOptions.onError?.(error, variables, context);
      onError?.(error, variables, context);
    },
  });
};
