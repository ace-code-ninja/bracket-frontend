import { useQuery } from '@tanstack/react-query';

import { api } from '../api-client.config';

const getUserPosition = async (bracketId: string) =>
  api.get(`/leaderboard/${bracketId}/me`);

export const useGetUserLeaderboardPositionQuery = (bracketId: string) => {
  return useQuery({
    queryKey: ['user-position', bracketId],
    queryFn: () => getUserPosition(bracketId),
    select: (data) => data.data.leaderboard[0],
    enabled: !!bracketId,
  });
};
