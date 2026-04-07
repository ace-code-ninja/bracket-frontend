import { useMemo } from 'react';

import { useGetBracketsQuery } from '@/api/brackets/getBrackets.ts';
import { Bracket } from '@/api/brackets/types.ts';

import { CardProps } from './types.ts';

export const useCardsData = (): CardProps[] => {
  const { data: brackets = [] } = useGetBracketsQuery();

  const createCardData = (bracket: Bracket): CardProps => ({
    ...bracket,
    backgroundClass: '',
    imageUrl: bracket.theme?.backgroundUrl || '',
    title: bracket.name || '',
  });

  return useMemo(() => brackets?.map(createCardData), [brackets]);
};
