import { useMutation, useQueryClient } from '@tanstack/react-query';

import { api } from '@/api/api-client.config.ts';
import { MutationConfig } from '@/api/react-query.config.ts';

import { ApiTagsEnum } from '@/enums/apiTags.enum.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';

import { UpdateSelectionsReqBodyV2 } from './types';

type UpdateSelectionsParams = UpdateSelectionsReqBodyV2 & {
  bracketId: string;
};

const updateSelections = ({ id, bracketId, ...data }: UpdateSelectionsParams) =>
  api.put(`/user-selection/${id}`, data, {
    params: {
      bracketId,
    },
  });

type UseCreateSelectionsOptions = {
  mutationConfig?: MutationConfig<typeof updateSelections>;
};

const useUpdateSelectionOptions = () => {
  const { auth } = useAuthStore();
  const queryClient = useQueryClient();

  return {
    queryKey: ['selections'],
    mutationFn: updateSelections,
    providesTags: [ApiTagsEnum.USER_SELECTIONS],
    enabled: !!auth,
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

export const useUpdateSelectionsMutation = ({
  mutationConfig,
}: UseCreateSelectionsOptions = {}) => {
  const defaultOptions = useUpdateSelectionOptions();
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
