import { useEffect } from 'react';

import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';

import { DiagramContainer } from '@/components/bracket/DiagramContainer';

import { useBracketByCompetition } from '@/hooks/useBracketByCompetition.ts';
import { useBracketIdView } from '@/hooks/useBracketIdView.ts';

import { useGameStore } from '@/store/zustand/useGame.store.ts';

const viewSearchParamsSchema = z.object({
  user: z.string().optional(),
});

export const Route = createFileRoute('/bracket/$id/view')({
  component: BracketViewPage,
  validateSearch: (search) => viewSearchParamsSchema.parse(search),
});

function BracketViewPage() {
  const { id } = Route.useParams();
  const { user: viewUserId } = Route.useSearch();
  const { setSelectedCompetition } = useGameStore();

  const { data } = useBracketIdView({
    bracketId: id,
    viewUserId,
  });

  useEffect(() => {
    if (data) {
      setSelectedCompetition(data.bracketSetting.bracketId);
    }
  }, [data, setSelectedCompetition]);

  useBracketByCompetition();

  return (
    <div
      id='bracket-page'
      className='md:max-w-screen-md lg:max-w-screen-lg xl:max-w-screen-lg mx-auto w-full min-h-svh md:mt-5'
    >
      <DiagramContainer viewUserId={viewUserId} />
    </div>
  );
}
