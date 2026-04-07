import { CardsSection } from '@/components/Home/CardSection/index.tsx';
import { MainSection } from '@/components/Home/MainSection/index.tsx';

import { PageLoader } from '@/elements/PageLoader/index.tsx';

import { useBracketSettings } from '@/hooks/useBracketSettings.ts';
import { useUserSelections } from '@/hooks/useUserSelections.ts';

export const HomePage = () => {
  const { isGetSelectionsLoading } = useUserSelections();
  const { isGetMatchesLoading } = useBracketSettings();

  return (
    <>
      <MainSection />
      <CardsSection />

      {(isGetSelectionsLoading || isGetMatchesLoading) && <PageLoader />}
    </>
  );
};
