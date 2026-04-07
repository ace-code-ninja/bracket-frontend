import { useNavigate } from '@tanstack/react-router';

import { ModalHeader } from '@/components/ModalHeader.tsx';
import { Button } from '@/components/ui/button.tsx';
import {
  Dialog,
  DialogContent,
  DialogFooter,
} from '@/components/ui/dialog.tsx';

import { useModals } from '@/hooks/useModals.ts';

export const ProfileRedirectModal = () => {
  const navigate = useNavigate();
  const { isProfileRedirectModalOpen, setIsProfileRedirectModalOpen } =
    useModals();

  const handleNavigateToProfile = async () => {
    await navigate({ to: '/auth/profile' });
    setIsProfileRedirectModalOpen(false);
  };

  return (
    <Dialog
      open={isProfileRedirectModalOpen}
      onOpenChange={() => setIsProfileRedirectModalOpen(false)}
    >
      <DialogContent>
        <ModalHeader
          title='Complete Your Profile'
          description='Please complete your profile by adding your first name and last name to continue'
        />

        <DialogFooter>
          <Button
            className='text-sm w-full'
            onClick={handleNavigateToProfile}
            variant='primary'
          >
            Go to Profile
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
