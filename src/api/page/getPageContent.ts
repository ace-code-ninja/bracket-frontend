import { useQuery } from '@tanstack/react-query';

import { api } from '@/api/api-client.config.ts';

import { useCustomerStore } from '@/store/zustand/useCustomer.store';

export type PageContentKey = 'how-to-play' | 'rules' | 'prizes' | 'terms';
interface PageContent {
  text: string;
}

type GetPageParams = {
  customerId?: string;
  bracketId?: string;
};

const getPageContent = async (
  pageKey: PageContentKey,
  params: GetPageParams
): Promise<{ data: PageContent }> => {
  return api.get(`/page/${pageKey}`, {
    params,
  });
};

export const useGetPageContentQuery = (
  pageKey: PageContentKey,
  bracketId?: string
) => {
  const { customer } = useCustomerStore();

  return useQuery({
    queryKey: ['page', pageKey, customer?.id, bracketId],
    queryFn: () =>
      getPageContent(pageKey, { customerId: customer?.id, bracketId }),
    select: (data: { data: PageContent }) => data.data,
  });
};
