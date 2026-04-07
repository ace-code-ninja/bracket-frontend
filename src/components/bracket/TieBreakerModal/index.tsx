import { ModalHeader } from '@/components/ModalHeader.tsx';
import { SubmitBracketButton } from '@/components/bracket/TiebreakerBlock/SubmitBracketButton.tsx';
import { TiebreakerInput } from '@/components/bracket/TiebreakerBlock/TiebreakerInput';
import {
  Dialog,
  DialogContent,
  DialogFooter,
} from '@/components/ui/dialog.tsx';

import { useModals } from '@/hooks/useModals.ts';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook';

export const TieBreakerModal = () => {
  const { isTiebreakerModalOpen, setIsTiebreakerModalOpen } = useModals();
  const { bracketSetting } = useMatchesStore();

  return (
    <Dialog
      open={isTiebreakerModalOpen}
      onOpenChange={() => setIsTiebreakerModalOpen(false)}
    >
      <DialogContent>
        <ModalHeader
          title='Tiebreaker'
          description={bracketSetting?.tiebreakerQuestion || ''}
        />

        <TiebreakerInput />

        <DialogFooter>
          <SubmitBracketButton />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
