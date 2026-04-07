import { useQuery } from '@tanstack/react-query';

import { api } from '@/api/api-client.config.ts';

import { GetSelectionsRes } from '@/@types/api.types.ts';

import { BracketAdapter } from '../brackets/BracketAdapter';
import { UserSelectionTypeV2 } from './types';

const getUserSelectionsByUser = async (
  userId: string,
  bracketId: string
): Promise<UserSelectionTypeV2> => {
  const { data } = await api.get<UserSelectionTypeV2>(
    `/user-selection/${bracketId}`,
    {
      params: { userId },
    }
  );
  return data;
};

export const useGetUserSelectionsByUserQuery = (
  userId: string | undefined,
  bracketId: string
) => {
  return useQuery({
    queryKey: ['user-selections-by-user', userId, bracketId],
    queryFn: async (): Promise<GetSelectionsRes> => {
      const raw = await getUserSelectionsByUser(userId!, bracketId!);
      try {
        const transformed = BracketAdapter.transformToUserSelectionType(raw);
        return { userSelections: [transformed] };
      } catch {
        return { userSelections: [] };
      }
    },
    enabled: !!userId && !!bracketId,
    retry: 1,
  });
};
