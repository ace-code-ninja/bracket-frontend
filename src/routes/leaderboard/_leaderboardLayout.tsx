import { createFileRoute } from '@tanstack/react-router';
import { AnimatePresence } from 'framer-motion';
import { z } from 'zod';

import { DesktopContainer } from '@/components/Layout/DesktopContainer.tsx';
import { ProfileRedirectModal } from '@/components/Modals/ProfileRedirectModal.tsx';
import AnimatedOutletFade from '@/components/animations/route-transitions/AnimatedOutletFade.component.tsx';

import { useProfileRedirect } from '@/hooks/useProfileRedirect.ts';

const leaderboardSearchParamsSchema = z.object({
  leagueId: z.number().min(1).optional(),
  tournamentId: z.number().min(1).optional(),
  type: z.string().optional(),
});

export const Route = createFileRoute('/leaderboard/_leaderboardLayout')({
  component: LeaderboardLayout,
  validateSearch: (search) => leaderboardSearchParamsSchema.parse(search),
});

function LeaderboardLayout() {
  useProfileRedirect();

  return (
    <DesktopContainer>
      <AnimatePresence mode='popLayout'>
        <AnimatedOutletFade />
      </AnimatePresence>

      <ProfileRedirectModal />
    </DesktopContainer>
  );
}
