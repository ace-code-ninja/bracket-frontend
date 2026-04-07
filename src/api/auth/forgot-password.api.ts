import { useMutation } from '@tanstack/react-query';

import { api } from '@/api/api-client.config';
import { MutationConfig } from '@/api/react-query.config';

const forgotPassword = (data: {
  email: string;
  appUrl: string;
}): Promise<{ success: boolean }> => api.post('/auth/forgot-password', data);

type UseForgotPasswordOptions = {
  mutationConfig?: MutationConfig<typeof forgotPassword>;
};

export const useForgotPasswordMutation = ({
  mutationConfig,
}: UseForgotPasswordOptions = {}) => {
  const { onSuccess, onError, ...restConfig } = mutationConfig || {};
  return useMutation({
    mutationFn: forgotPassword,
    onSuccess: (...args) => {
      onSuccess?.(...args);
    },
    onError: (...args) => {
      console.log('error', args);
      onError?.(args?.[0]?.response);
    },
    ...restConfig,
  });
};
