import { createFileRoute } from '@tanstack/react-router';
import { AnimatePresence } from 'framer-motion';

import { DesktopContainer } from '@/components/Layout/DesktopContainer.tsx';
import AnimatedOutletFade from '@/components/animations/route-transitions/AnimatedOutletFade.component.tsx';

export const Route = createFileRoute('/my-leagues/_leaguesLayout')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <DesktopContainer>
      <AnimatePresence mode='popLayout'>
        <AnimatedOutletFade />
      </AnimatePresence>
    </DesktopContainer>
  );
}
