import { useQuery } from '@tanstack/react-query';

import { GetMatchesResponseExtended } from '@/@types/api.types';

import { MOCK_BRACKETS } from '../../mock/brakcets';
import { api } from '../api-client.config';
import { BracketAdapter } from './BracketAdapter';

export const getBracket = (bracketId: string) =>
  Promise.resolve(MOCK_BRACKETS[bracketId || '']);

export const useGetBracketQuery = (bracketId: string) => {
  return useQuery({
    queryKey: ['bracket', bracketId],
    queryFn: () => getBracket(bracketId),
    enabled: !!bracketId,
    select: (response): GetMatchesResponseExtended => {
      const oldFormat = BracketAdapter.adapt(response.data);

      return { ...oldFormat, rounds: response.data.rounds };
    },
  });
};
