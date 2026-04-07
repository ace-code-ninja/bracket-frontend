import { useNavigate, useParams } from '@tanstack/react-router';

import { ModalHeader } from '@/components/ModalHeader.tsx';
import { Share } from '@/components/bracket/Share/index.tsx';
import { Button } from '@/components/ui/button.tsx';
import {
  Dialog,
  DialogContent,
  DialogFooter,
} from '@/components/ui/dialog.tsx';

import { useModals } from '@/hooks/useModals.ts';

export const CongratsSavePicksModal = ({
  bracketId,
}: {
  bracketId: string;
}) => {
  const { isCongratsSavePicksModalOpen, setIsCongratsSavePicksModalOpen } =
    useModals();

  const navigate = useNavigate();
  return (
    <Dialog
      open={isCongratsSavePicksModalOpen}
      onOpenChange={() => setIsCongratsSavePicksModalOpen(false)}
    >
      <DialogContent hideCloseButton>
        <ModalHeader
          title={
            <span>
              Congrats, <br /> Your picks are in!
            </span>
          }
          description='Invite your friends and compete to see who comes out on top!'
        />

        <Share />

        <DialogFooter>
          <Button
            className='text-sm w-full'
            onClick={() => {
              navigate({
                to: '/leaderboard/$bracketId',
                params: { bracketId },
              });
              setIsCongratsSavePicksModalOpen(false);
            }}
            variant='secondary'
          >
            Leaderboard
          </Button>
          <Button
            className='text-sm w-full'
            onClick={() => {
              navigate({ to: '/' });
              setIsCongratsSavePicksModalOpen(false);
            }}
            size='lg'
            variant='secondary'
          >
            Back to lobby
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
