import { useMemo } from 'react';

import { Button } from '@/components/ui/button.tsx';

import analytics from '@/hooks/GoogleAnalytics/analytics.ts';
import { useBracketSettings } from '@/hooks/useBracketSettings.ts';
import { useMakeSelections } from '@/hooks/useMakeSelections.ts';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';
import {
  isBracketCompleted,
  isTiebreakerButtonDisabled,
} from '@/utils/bracket.util.ts';

export const SubmitBracketButton = () => {
  const {
    conferences,
    matches,
    selections,
    tiebreakerValue,
    isBracketEnabled,
  } = useMatchesStore();

  const { bracket_section, tournament_name } = useBracketSettings();

  const { handleSelections } = useMakeSelections();

  const isAllBracketCompleted = useMemo(
    () => isBracketCompleted({ conferences, matches, selections }),
    [conferences, matches, selections]
  );

  const isBtnDisabled = useMemo(
    () =>
      isTiebreakerButtonDisabled(
        String(tiebreakerValue),
        isAllBracketCompleted
      ),
    [isAllBracketCompleted, tiebreakerValue]
  );

  const onSubmit = async () => {
    analytics.sendEvent({
      event: 'button_clicked',
      button_text: 'SUBMIT BRACKET',
      bracket_section,
      tournament_name,
      page_name: 'bracket',
    });

    await handleSelections(Number(tiebreakerValue));
  };

  if (!isBracketEnabled) return null;

  return (
    <Button
      disabled={isBtnDisabled}
      onClick={onSubmit}
      variant='primary'
      className='w-full uppercase'
    >
      Submit
    </Button>
  );
};
