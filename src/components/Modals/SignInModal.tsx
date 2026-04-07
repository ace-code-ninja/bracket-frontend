import { useNavigate } from '@tanstack/react-router';

import { ModalHeader } from '@/components/ModalHeader.tsx';
import { Button } from '@/components/ui/button.tsx';
import {
  Dialog,
  DialogContent,
  DialogFooter,
} from '@/components/ui/dialog.tsx';

import { useModals } from '@/hooks/useModals.ts';

export const SignInModal = () => {
  const navigate = useNavigate();
  const { isLoginModalOpen, setIsLoginModalOpen } = useModals();

  return (
    <Dialog
      open={isLoginModalOpen}
      onOpenChange={() => setIsLoginModalOpen(false)}
    >
      <DialogContent>
        <ModalHeader
          title='Log In Required'
          description='Please log in or create an account to make your bracket picks'
        />

        <DialogFooter className='grid md:grid-cols-2 gap-4'>
          <Button
            className='text-sm w-full'
            onClick={() => {
              navigate({ to: '/auth/login' });
              setIsLoginModalOpen(false);
            }}
            variant='primary'
          >
            Log in
          </Button>
          <Button
            className='text-sm w-full'
            onClick={() => {
              navigate({ to: '/auth/signup' });
              setIsLoginModalOpen(false);
            }}
            variant='secondary'
          >
            Sign up
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
