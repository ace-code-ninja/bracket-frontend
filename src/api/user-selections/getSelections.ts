import { useQuery } from '@tanstack/react-query';

import { api } from '@/api/api-client.config.ts';
import { QueryConfig } from '@/api/react-query.config.ts';

import { ApiTagsEnum } from '@/enums/apiTags.enum.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';

import { GetSelectionsRes } from '@/@types/api.types.ts';

import { MOCK_SELECTIONS } from '../../mock/selections';
import { BracketAdapter } from '../brackets/BracketAdapter';
import { UserSelectionTypeV2 } from './types';

export interface GetSelectionsParams {
  bracketId?: string;
}

// BE returns different data from 2 endpoints
interface ExpectedResponse {
  data: {
    userSelections: UserSelectionTypeV2[];
  };
}

const getSelections = async ({
  bracketId,
}: GetSelectionsParams): Promise<ExpectedResponse> => {
  if (bracketId) {
    return {
      data: {
        userSelections: [{ ...MOCK_SELECTIONS[bracketId || ''].data }],
      },
    };
  }

  return Promise.resolve(MOCK_SELECTIONS[bracketId || '']);
};

const useGetSelectionsQueryOptions = (bracketId?: string) => {
  const { auth } = useAuthStore();

  return {
    queryKey: ['selections', bracketId],
    queryFn: () => getSelections({ bracketId }),
    providesTags: [ApiTagsEnum.USER_SELECTIONS],
    enabled: !!auth?.accessToken,
    retry: 1,
    select: (response: ExpectedResponse): GetSelectionsRes => {
      console.log('🚀 ~> response:', response);
      try {
        const userSelections = BracketAdapter.transformToUserSelectionType(
          response.data.userSelections[0]
        );

        return { userSelections: [userSelections] };
      } catch {
        return { userSelections: [] };
      }
    },
  };
};

type UseGetSelectionsOptions = {
  queryConfig?: QueryConfig<typeof getSelections>;
  competition?: string;
};

export const useGetSelectionsQuery = (options?: UseGetSelectionsOptions) => {
  return useQuery({
    ...useGetSelectionsQueryOptions(options?.competition),
    ...options,
  });
};
