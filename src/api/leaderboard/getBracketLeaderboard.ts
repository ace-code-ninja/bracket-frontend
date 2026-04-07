import { useInfiniteQuery } from '@tanstack/react-query';

import { api } from '../api-client.config';
import { LeaderboardItemType } from './types';

interface GetLeaderboardParams {
  bracketId: string;
  page?: number;
  pageSize?: number;
}

interface LeaderboardResponse {
  data: {
    leaderboard: LeaderboardItemType[];
    stats: {
      totalPlayers: number;
      perfectBrackets?: number;
      avgScore: number;
    };
    pagination: {
      page: number;
      totalPages: number;
      pageSize: number;
    };
  };
}

const getBracketLeaderboard = ({
  bracketId,
  ...params
}: GetLeaderboardParams): Promise<LeaderboardResponse> =>
  api.get(`/leaderboard/${bracketId}`, {
    params,
  });

export const useGetBracketLeaderboardQuery = (bracketId: string) => {
  return useInfiniteQuery({
    queryKey: ['bracket-leaderboard', bracketId],
    queryFn: async ({ pageParam }) => {
      try {
        return await getBracketLeaderboard({
          bracketId,
          page: pageParam,
        });

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (error: any) {
        if (error.status === 404) {
          throw new Error('Leaderboard not found for this bracket');
        }
        throw error;
      }
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const totalPages = lastPage.data.pagination.totalPages;
      const currentPage = lastPage.data.pagination.page;
      return currentPage < totalPages ? currentPage + 1 : undefined;
    },
    select: (response) => {
      const { pages } = response;
      const leaderboard = pages.flatMap((page) => page.data.leaderboard);
      return {
        leaderboard,
        stats: pages[0].data.stats,
      };
    },
    enabled: !!bracketId,
  });
};
