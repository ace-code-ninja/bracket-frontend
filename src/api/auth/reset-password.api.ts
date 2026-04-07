import { useMutation } from '@tanstack/react-query';

import { api } from '@/api/api-client.config';
import { MutationConfig } from '@/api/react-query.config';

const resetPassword = (
  data: {
    newPassword: string;
  },
  token: string
): Promise<{ success: boolean }> =>
  api.post('/auth/reset-password', { ...data, token });

type UseForgotPasswordOptions = {
  token: string;
  mutationConfig?: MutationConfig<typeof resetPassword>;
};

export const useResetPasswordMutation = ({
  token,
  mutationConfig = {},
}: UseForgotPasswordOptions) => {
  return useMutation({
    mutationFn: (data) => resetPassword(data, token),
    ...mutationConfig,
  });
};
