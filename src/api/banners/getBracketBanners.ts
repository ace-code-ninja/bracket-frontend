import { useQueries } from '@tanstack/react-query';

import { useCustomerStore } from '@/store/zustand/useCustomer.store';

import { api } from '../api-client.config';
import { BracketBanner } from './types';

const getBracketBanners = (
  bracketId: string
): Promise<{ data: BracketBanner[] }> =>
  api.get(`/promotions/bracket/${bracketId}`);

const getCustomerBanners = (
  customerId: string
): Promise<{ data: BracketBanner[] }> =>
  api.get(`/promotions/customer/${customerId}`);

export const useGetBracketBannersQuery = (bracketId: string) => {
  const { customer } = useCustomerStore();

  const queries = useQueries({
    queries: [
      {
        queryKey: ['bracket-banners', bracketId, customer?.id],
        queryFn: () => getBracketBanners(bracketId),
        select: (response) => {
          return response.data;
        },
        enabled: !!bracketId,
        staleTime: Infinity,
      },
      {
        queryKey: ['customer-banners', customer?.id],
        queryFn: () => getCustomerBanners(customer?.id || ''),
        select: (response) => {
          return response.data;
        },
        enabled: !!customer?.id,
        staleTime: Infinity,
      },
    ],
  });

  const bracketBanners = queries[0].data || [];
  const customerBanners = queries[1].data || [];

  const uniqueBanners = [
    ...new Set([...bracketBanners, ...customerBanners]),
  ] as BracketBanner[];

  const banners = uniqueBanners;

  return {
    banners,
  };
};
