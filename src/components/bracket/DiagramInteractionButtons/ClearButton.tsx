import { useState } from 'react';

import { MinusRoundIcon } from '@/assets/icons/MinusRound.icon.tsx';

import { ModalHeader } from '@/components/ModalHeader.tsx';
import { Button } from '@/components/ui/button.tsx';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog.tsx';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';

export const ClearButton = () => {
  const [open, setOpen] = useState(false);
  const onClose = () => setOpen(false);

  const { clearBracket } = useMatchesStore();

  const onModalSubmit = () => {
    clearBracket();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant='diagramInteraction'>
          <span>Clear</span>
          <MinusRoundIcon />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <ModalHeader
          title='Are you sure?'
          description='This will clear the full bracket'
        />

        <DialogFooter className='gap-2'>
          <Button
            onClick={onModalSubmit}
            size='lg'
            variant='primary'
            className='uppercase font-bold'
          >
            Clear Full Bracket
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
