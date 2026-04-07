import { useMemo, useState } from 'react';

import { DominosIcon } from '@/assets/icons/Dominos.icon.tsx';

import { ModalHeader } from '@/components/ModalHeader.tsx';
import { Button } from '@/components/ui/button.tsx';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog.tsx';

import analytics from '@/hooks/GoogleAnalytics/analytics.ts';
import { useBracketSettings } from '@/hooks/useBracketSettings.ts';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';

import { isAllConferencesExceptFinalCompleted } from '@/utils/bracket.util.ts';

export const RandomButton = () => {
  const [open, setOpen] = useState(false);
  const onClose = () => setOpen(false);

  const {
    clearBracket,
    randomizeBracket,
    randomizeCurrentConference,
    selectedConferenceId,
    conferences,
    matches,
    selections,
  } = useMatchesStore();
  const { bracket_section, tournament_name } = useBracketSettings();

  const isFinalConfSelected = useMemo(
    () =>
      conferences.find((x) => x.rounds['A'].length)?.conferenceId ===
      selectedConferenceId,
    [conferences, selectedConferenceId]
  );
  const isFinalAndNoOtherConfSelections = useMemo(
    () =>
      isFinalConfSelected &&
      !isAllConferencesExceptFinalCompleted({
        conferences,
        matches,
        selections,
      }),
    [conferences, isFinalConfSelected, matches, selections]
  );

  const handleRandomFull = () => {
    analytics.sendEvent({
      event: 'button_clicked',
      button_text: 'RANDOMIZE FULL BRACKET',
      bracket_section,
      tournament_name,
      page_name: 'bracket',
    });

    clearBracket();
    randomizeBracket();
    onClose();
  };
  const handleRandomCurrent = () => {
    analytics.sendEvent({
      event: 'button_clicked',
      button_text: 'RANDOMIZE CURRENT REGION',
      bracket_section,
      tournament_name,
      page_name: 'bracket',
    });

    randomizeCurrentConference();
    onClose();
  };

  const onTriggerClick = () => {
    analytics.sendEvent({
      event: 'button_clicked',
      button_text: 'Random',
      bracket_section,
      tournament_name,
      page_name: 'bracket',
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant='diagramInteraction' onClick={onTriggerClick}>
          <span>Random</span>
          <DominosIcon />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <ModalHeader
          title='Randomize'
          description='Randomly select outcomes for your remaining selections in this
            region or choose to do the same for the full bracket'
        />

        <DialogFooter className='gap-2'>
          <Button
            disabled={isFinalAndNoOtherConfSelections}
            onClick={handleRandomCurrent}
            size='lg'
            variant='primary'
            className='uppercase font-bold'
          >
            Randomize Current Screen
          </Button>
          <Button
            onClick={handleRandomFull}
            size='lg'
            variant='primary'
            className='uppercase font-bold'
          >
            Randomize Full Bracket
          </Button>
          <Button
            onClick={onClose}
            size='lg'
            variant='secondary'
            className='uppercase font-bold'
          >
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
