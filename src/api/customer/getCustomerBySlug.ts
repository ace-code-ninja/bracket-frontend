import { useQuery } from '@tanstack/react-query';

import { useCustomerStore } from '@/store/zustand/useCustomer.store';

import { api } from '../api-client.config';

const getCustomerBySlug = (slug: string) => {
  return Promise.resolve({
    data: {
      id: '1c3ba714-6493-43c0-9e36-22da11f84be9',
      name: '',
      slug: '',
      logoDarkUrl: '',
      logoLightUrl: '',
      createdAt: '2026-03-12T00:01:19.113Z',
      updatedAt: '2026-03-12T00:01:19.114Z',
    },
  });
};

export const useGetCustomerQuery = () => {
  const { slug } = useCustomerStore();

  return useQuery({
    queryKey: ['customer', slug],
    queryFn: () => getCustomerBySlug(slug),
    enabled: !!slug,
    select: (data) => data.data,
  });
};
