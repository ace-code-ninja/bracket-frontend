import { useState } from 'react';

import { useParams } from '@tanstack/react-router';

import { useRemoveUserFromLeagueMutation } from '@/api/leagues/leagueId/removeUserFromLeague.ts';

import { Button } from '@/components/ui/button.tsx';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from '@/components/ui/dialog.tsx';
import { useToast } from '@/components/ui/use-toast.ts';

export const RemoveUserButton = ({
  userId,
  username,
}: {
  userId: string;
  username: string;
}) => {
  const { toast } = useToast();

  // Get leagueId from id param
  const { leagueId } = useParams({
    from: '/my-leagues/_leaguesLayout/$leagueId',
  });

  const {
    mutate: triggerDeleteUserFromLeague,
    data,
    isPending: isDeleteUserLoading,
  } = useRemoveUserFromLeagueMutation();

  const [showModal, setShowModal] = useState(false);

  const onClose = () => setShowModal(false);

  const handleConfirmClick = async () => {
    if (!userId) return;

    try {
      triggerDeleteUserFromLeague({
        userId,
        leagueId: Number(leagueId),
      });

      if (data?.success) {
        toast({
          title: `${username} was successfully excluded from your pool`,
          variant: 'success',
        });
      } else
        toast({
          title: 'Error',
          description: 'Something went wrong',
          variant: 'destructive',
        });

      setShowModal(false);
    } catch {
      toast({
        title: 'Something went wrong...',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={showModal} onOpenChange={setShowModal}>
      <DialogTrigger>
        <svg
          fill='none'
          height='22'
          viewBox='0 0 22 22'
          width='22'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M10.9997 1.8335C5.93967 1.8335 1.83301 5.94016 1.83301 11.0002C1.83301 16.0602 5.93967 20.1668 10.9997 20.1668C16.0597 20.1668 20.1663 16.0602 20.1663 11.0002C20.1663 5.94016 16.0597 1.8335 10.9997 1.8335ZM15.583 11.9168H6.41634V10.0835H15.583V11.9168Z'
            fill='#EA4A29'
          />
        </svg>
      </DialogTrigger>
      <DialogContent className='p-5'>
        <DialogHeader>
          <div className='flex justify-center'>
            <svg
              fill='none'
              height='40'
              viewBox='0 0 22 22'
              width='40'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M10.9997 1.8335C5.93967 1.8335 1.83301 5.94016 1.83301 11.0002C1.83301 16.0602 5.93967 20.1668 10.9997 20.1668C16.0597 20.1668 20.1663 16.0602 20.1663 11.0002C20.1663 5.94016 16.0597 1.8335 10.9997 1.8335ZM15.583 11.9168H6.41634V10.0835H15.583V11.9168Z'
                fill='#EA4A29'
              />
            </svg>
          </div>

          <p className='text-center mt-2'>
            Are you sure you want to remove {username}?
          </p>
        </DialogHeader>

        <DialogFooter className='gap-3'>
          <Button onClick={onClose} variant='secondary'>
            CANCEL
          </Button>
          <Button
            disabled={isDeleteUserLoading}
            onClick={handleConfirmClick}
            variant='primary'
          >
            Remove
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
