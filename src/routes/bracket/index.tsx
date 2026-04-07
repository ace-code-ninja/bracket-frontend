import { createFileRoute } from '@tanstack/react-router';

import { CardsSection } from '@/components/Home/CardSection';
import { ProfileRedirectModal } from '@/components/Modals/ProfileRedirectModal.tsx';

import { PageLoader } from '@/elements/PageLoader';

import { useBracketSettings } from '@/hooks/useBracketSettings';
import { useProfileRedirect } from '@/hooks/useProfileRedirect.ts';

export const Route = createFileRoute('/bracket/')({
  component: BracketPage,
});

function BracketPage() {
  const { isGetMatchesLoading } = useBracketSettings();

  useProfileRedirect();

  return (
    <>
      <div className='p-3 md:p-0 md:mb-40'>
        <CardsSection />
      </div>

      <ProfileRedirectModal />

      {isGetMatchesLoading && <PageLoader />}
    </>
  );
}
