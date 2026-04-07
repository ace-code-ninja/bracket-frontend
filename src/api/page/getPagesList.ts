import { useQuery } from '@tanstack/react-query';

import { useCustomerStore } from '@/store/zustand/useCustomer.store';

import { api } from '../api-client.config';

type PageKey = {
  customerId: string | null;
  id: string;
  key: string;
  label: string;
};

export const useGetPagesListQuery = () => {
  const { customer } = useCustomerStore();

  return useQuery({
    queryKey: ['pages-list', customer?.id],
    queryFn: (): Promise<{ data: PageKey[] }> =>
      api.get('/pages/keys', {
        params: {
          customerId: customer?.id,
        },
      }),
    staleTime: 60 * 60 * 1000,
    select: (data) => data.data,
  });
};
