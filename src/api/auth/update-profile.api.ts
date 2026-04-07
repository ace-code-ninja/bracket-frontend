import {
  UseMutationOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { api } from '../api-client.config';
import { ProfileForm, ProfileUpdateRequestBody } from './profileForm.schema';

type UpdateProfileResponse = ProfileForm;

const updateProfile = (
  data: ProfileUpdateRequestBody
): Promise<UpdateProfileResponse> => api.put('/auth/me', data);

export const useUpdateProfileMutation = (config?: {
  mutationConfig?: UseMutationOptions<
    UpdateProfileResponse,
    Error,
    ProfileUpdateRequestBody
  >;
}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfile,
    ...config?.mutationConfig,
    onSuccess: (data, variables, context) => {
      queryClient.setQueryData(['userProfile'], data);
      if (config?.mutationConfig?.onSuccess) {
        config.mutationConfig.onSuccess(data, variables, context);
      }
    },
  });
};
