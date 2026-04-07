import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';

// * API
import { api } from '@/api/api-client.config';
import { loginFormSchema } from '@/api/auth/loginForm.schema';
import { MutationConfig } from '@/api/react-query.config';

import { useCustomerStore } from '@/store/zustand/useCustomer.store';

import { AuthLoginResponse } from '@/@types/api.types';

const login = (
  data: z.infer<typeof loginFormSchema>
): Promise<AuthLoginResponse> => {
  return api.post('/auth/login', data);
};

type UseLoginOptions = {
  mutationConfig?: MutationConfig<typeof login>;
};

export const useLoginMutation = ({ mutationConfig }: UseLoginOptions = {}) => {
  const { customer } = useCustomerStore();
  const { onSuccess, ...restConfig } = mutationConfig || {};

  return useMutation({
    mutationFn: (data) => login({ ...data, customerId: customer?.id }),
    onSuccess: (...args) => {
      onSuccess?.(...args);
    },
    ...restConfig,
  });
};
