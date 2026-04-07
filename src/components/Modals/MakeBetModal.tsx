import { ModalHeader } from '@/components/ModalHeader.tsx';
import { Button } from '@/components/ui/button.tsx';
import {
  Dialog,
  DialogContent,
  DialogFooter,
} from '@/components/ui/dialog.tsx';

import { useModals } from '@/hooks/useModals.ts';

export const MakeBetModal = () => {
  const {
    isMakeBetModalOpen,
    setIsMakeBetModalOpen,
    setIsCongratsSavePicksModalOpen,
  } = useModals();

  return (
    <Dialog
      open={isMakeBetModalOpen}
      onOpenChange={() => setIsMakeBetModalOpen(false)}
    >
      <DialogContent>
        <ModalHeader
          logo={
            <a
              href={import.meta.env.VITE_APP_LEGENDZ_LINK}
              target='_blank'
              rel='noopener noreferrer'
            >
              <img
                src={`${import.meta.env.VITE_ASSETS_STORAGE_URL}/logo-dark.svg`}
                className='w-60 mx-auto mb-8 top-[15%]'
                alt='logo'
              />
            </a>
          }
          title='Sign up for 3 SC + 500 Gold Coins FREE and 50% extra on your First Purchase!'
          description='USA (Excluding the States of Washington, Michigan, Nevada, Ohio, Montana and Idaho)'
        />

        <DialogFooter className='grid md:grid-cols-2 gap-4'>
          <Button
            className='text-sm w-full'
            onClick={() => {
              window.open(import.meta.env.VITE_APP_LEGENDZ_LINK, '_blank');
            }}
            variant='primary'
          >
            Claim now
          </Button>
          <Button
            className='text-sm w-full'
            onClick={() => {
              setIsMakeBetModalOpen(false);
              setIsCongratsSavePicksModalOpen(true);
            }}
            variant='secondary'
          >
            CONTINUE
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
