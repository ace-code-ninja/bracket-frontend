import { useEffect, useRef } from 'react';

import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { z } from 'zod';

import { useGetBracketQuery } from '@/api/brackets/getBracket';

import { MakeBetModal } from '@/components/Modals/MakeBetModal.tsx';
import { ProfileRedirectModal } from '@/components/Modals/ProfileRedirectModal.tsx';
import { DiagramContainer } from '@/components/bracket/DiagramContainer';
import { TieBreakerModal } from '@/components/bracket/TieBreakerModal';

import analytics from '@/hooks/GoogleAnalytics/analytics.ts';
import { useBracketByCompetition } from '@/hooks/useBracketByCompetition.ts';
import { useBracketSettings } from '@/hooks/useBracketSettings.ts';
import { useProfileRedirect } from '@/hooks/useProfileRedirect.ts';

import { useGameStore } from '@/store/zustand/useGame.store.ts';

import { logger } from '@/utils/logger';

const bracketSearchParamsSchema = z.object({
  type: z.string().optional(),
});

export const Route = createFileRoute('/bracket/$id/')({
  component: BracketPage,
  validateSearch: (search) => bracketSearchParamsSchema.parse(search),
});

function BracketPage() {
  const { id } = Route.useParams();
  const { game_status, isSelectionsClosed } = useBracketSettings();
  const { setSelectedCompetition } = useGameStore();
  const navigate = useNavigate();

  useProfileRedirect();

  const { data } = useGetBracketQuery(id);
  const bracketData = data;

  useEffect(() => {
    if (isSelectionsClosed) {
      navigate({ to: '/bracket/$id/view', params: { id } });
    }
  }, [isSelectionsClosed, navigate, id]);

  useEffect(() => {
    if (bracketData) {
      setSelectedCompetition(bracketData.bracketSetting.bracketId);
    }
  }, [bracketData, setSelectedCompetition]);

  useBracketByCompetition();

  const analyticsRef = useRef<boolean>(false);
  useEffect(() => {
    if (!analyticsRef.current && bracketData) {
      analyticsRef.current = true;

      analytics.sendEvent({
        event: 'bracket_viewed',
        tournament_name: bracketData?.bracketSetting.bracketId,
        game_status,
        page_name: 'bracket',
      });
      logger.info('Analytics send: Bracket viewed', {
        tournament_name: bracketData?.bracketSetting.bracketId,
        game_status,
        page_name: 'bracket',
      });
    }
  }, [analyticsRef, bracketData, game_status]);

  return (
    <div
      id='bracket-page'
      className='md:max-w-screen-md lg:max-w-screen-lg xl:max-w-screen-lg mx-auto w-full min-h-svh md:mt-5'
    >
      <DiagramContainer />

      <ProfileRedirectModal />

      <TieBreakerModal />

      <MakeBetModal />
    </div>
  );
}
