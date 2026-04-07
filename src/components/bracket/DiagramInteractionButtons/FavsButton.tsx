import { useMemo, useState } from 'react';

import { PrizeIcon } from '@/assets/icons/Prize.icon.tsx';

import { Button } from '@/components/ui/button.tsx';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog.tsx';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';

import { isAllConferencesExceptFinalCompleted } from '@/utils/bracket.util.ts';

export const FavsButton = () => {
  const [open, setOpen] = useState(false);
  const onClose = () => setOpen(false);

  const { selectedConferenceId, conferences, matches, selections } =
    useMatchesStore();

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

  const handleFavsCurrent = () => {
    // TODO Favs current
    onClose();
  };
  const handleFavsFull = () => {
    // TODO Favs full
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant='diagramInteraction'>
          <span>Favs</span>
          <PrizeIcon />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you sure?</DialogTitle>
          <DialogDescription>
            Select to use Favs for the remaining selections or full bracket
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            disabled={isFinalAndNoOtherConfSelections}
            onClick={handleFavsCurrent}
            size='lg'
            variant='primary'
          >
            Fav Remaining Selections
          </Button>
          <Button onClick={handleFavsFull} size='lg' variant='primary'>
            Fav Full Bracket
          </Button>
          <Button onClick={onClose} size='lg' variant='secondary'>
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
