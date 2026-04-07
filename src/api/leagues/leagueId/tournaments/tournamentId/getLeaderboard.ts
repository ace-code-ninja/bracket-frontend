import { useQuery } from '@tanstack/react-query';

import { api } from '@/api/api-client.config';
import { QueryConfig } from '@/api/react-query.config';

import { env } from '@/config/env';

import { CompetitionTypeEnum } from '@/enums/competition.enum.ts';

import { PickemLeaderboard } from '@/@types/api.types.ts';

const getLeaderboard = async ({
  competition,
  leagueId,
  tournamentId,
}: {
  competition: CompetitionTypeEnum;
  leagueId: number;
  tournamentId: number;
  offset?: number;
  limit?: number;
}): Promise<PickemLeaderboard> => {
  return await api.get(
    `/league/${leagueId}/tournament/${tournamentId}/leaderboard`,
    {
      params: {
        competition,
      },
    }
  );
};

type UseTournamentLeaderboardOptions = {
  competition: CompetitionTypeEnum;
  leagueId?: number;
  tournamentId: number;
  offset?: number;
  limit?: number;
  queryConfig?: QueryConfig<typeof getLeaderboard>;
};

export const useTournamentLeaderboard = ({
  leagueId = 1,
  tournamentId,
  competition,
}: UseTournamentLeaderboardOptions) => {
  return useQuery({
    queryFn: () => getLeaderboard({ leagueId, tournamentId, competition }),
    queryKey: ['getTournamentLeaderboard', leagueId, tournamentId, competition],
  });
};
