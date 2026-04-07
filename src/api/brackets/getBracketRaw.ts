import { useQuery } from '@tanstack/react-query';

import { MOCK_BRACKETS } from '../../mock/brakcets';
import { api } from '../api-client.config';
import { GetBracketResponse } from './types';

export const getBracketRaw = (bracketId: string) =>
  Promise.resolve(MOCK_BRACKETS[bracketId || '']);

export const useGetBracketRawQuery = (bracketId: string) => {
  return useQuery({
    queryKey: ['bracket-raw', bracketId],
    queryFn: async () => {
      const response = await getBracketRaw(bracketId);
      return response.data;
    },
    enabled: !!bracketId,
  });
};
