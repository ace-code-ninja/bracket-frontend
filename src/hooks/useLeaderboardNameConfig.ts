import { useQuery } from '@tanstack/react-query';

import { env } from '@/config/env.ts';

import { useCustomerStore } from '@/store/zustand/useCustomer.store';

type LeaderboardNameConfig = {
  useRealNamesCustomerIds?: string[];
};

function buildLeaderboardConfigUrl(storageName: string) {
  return `https://${storageName}.blob.core.windows.net/web-app-config/leaderboard.json`;
}

async function fetchLeaderboardNameConfig(
  storageName: string
): Promise<LeaderboardNameConfig> {
  const url = buildLeaderboardConfigUrl(storageName);
  const res = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to load leaderboard config: ${res.status}`);
  }

  return (await res.json()) as LeaderboardNameConfig;
}

export const useLeaderboardNameConfig = () => {
  const { customer } = useCustomerStore();
  const customerId = customer?.id;

  const storageName = env.STORAGE_RESOURCE_NAME;

  const query = useQuery({
    queryKey: ['leaderboard-name-config', storageName],
    queryFn: () => fetchLeaderboardNameConfig(storageName),
    enabled: Boolean(storageName),
    staleTime: Infinity,
    retry: 1,
    refetchOnWindowFocus: false,
  });

  const allowlist = query.data?.useRealNamesCustomerIds ?? [];
  const useRealNamesForCustomer = Boolean(
    customerId && allowlist.includes(customerId)
  );

  return {
    ...query,
    useRealNamesForCustomer,
  };
};
