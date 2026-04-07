import { useState } from 'react';

import { ModalHeader } from '@/components/ModalHeader.tsx';
import { Button, ButtonProps } from '@/components/ui/button.tsx';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog.tsx';

import { useAppNav } from '@/hooks/useAppNav.hook.tsx';

import { useAuthStore } from '@/store/zustand/useAuth.store';

export const LogoutButton = ({ variant = 'link' }: ButtonProps) => {
  const { logout } = useAppNav();
  const { auth } = useAuthStore();

  const [open, setOpen] = useState(false);

  if (!auth) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={variant}>
          <span className='text-sm lg:text-base font-normal '>
            {logout.label}
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className='fixed left-1/2 top-[15%] -translate-x-1/2 w-[90vw] max-w-[400px]'>
        <ModalHeader
          title='Log Out'
          description='Are you sure you want to log out?'
        />

        <DialogFooter className='grid md:grid-cols-2 gap-4'>
          <Button
            className='text-sm w-full'
            onClick={() => setOpen(false)}
            variant='secondary'
          >
            Cancel
          </Button>
          <Button
            className='text-sm w-full'
            onClick={logout.handle}
            variant='primary'
          >
            Log Out
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
