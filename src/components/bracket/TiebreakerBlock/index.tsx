import { PageLoader } from '@/elements/PageLoader/index.tsx';

import { useBracketSettings } from '@/hooks/useBracketSettings.ts';
import { useMakeSelections } from '@/hooks/useMakeSelections.ts';

import { SubmitBracketButton } from './SubmitBracketButton.tsx';
import { TiebreakerInput } from './TiebreakerInput.tsx';

export const TiebreakerBlock = () => {
  const { isUpdateSelectionsLoading, isCreateSelectionsLoading } =
    useMakeSelections();
  const { tiebreakerQuestion } = useBracketSettings();

  return (
    <>
      {(isUpdateSelectionsLoading || isCreateSelectionsLoading) && (
        <PageLoader />
      )}
      <div className='absolute z-10 w-full -bottom-3 text-center left-1/2 -translate-x-1/2 max-w-[300px] md:max-w-[400px] rounded-lg shadow-lg dark:shadow-white/30 p-4 dark:bg-black/95 space-y-4'>
        <span className='pb-1 px-1 border-b-2 border-solid border-primary dark:border-white text-md uppercase font-bold'>
          Last Step
        </span>
        <div className='space-y-3'>
          <p className='font-semibold'>{tiebreakerQuestion}</p>
          <TiebreakerInput />
          <SubmitBracketButton />
        </div>
      </div>
    </>
  );
};
