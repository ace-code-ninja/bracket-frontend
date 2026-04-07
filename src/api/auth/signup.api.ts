import { useMutation } from '@tanstack/react-query';

import { api } from '@/api/api-client.config';
import { SignupRequestBody } from '@/api/auth/signupForm.schema.ts';
import { MutationConfig } from '@/api/react-query.config';

import { useCustomerStore } from '@/store/zustand/useCustomer.store';

import { AuthLoginResponse } from '@/@types/api.types';

const signup = (data: SignupRequestBody): Promise<AuthLoginResponse> => {
  return api.post('/auth/signup', data);
};

type UseSignupOptions = {
  mutationConfig?: MutationConfig<typeof signup>;
};

export const useSignupMutation = ({
  mutationConfig,
}: UseSignupOptions = {}) => {
  const { onSuccess, ...restConfig } = mutationConfig || {};

  const { customer } = useCustomerStore();

  return useMutation({
    onSuccess: (...args) => {
      onSuccess?.(...args);
    },
    ...restConfig,
    mutationFn: (data) => signup({ ...data, customerId: customer?.id }),
  });
};
