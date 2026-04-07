import { useEffect, useState } from 'react';

import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { useDeleteLeagueMutation } from '@/api/leagues/deleteLeague.ts';

import { ModalHeader } from '@/components/ModalHeader.tsx';
import { Button } from '@/components/ui/button.tsx';
import {
  Drawer,
  DrawerContent,
  DrawerTrigger,
} from '@/components/ui/drawer.tsx';
import { toast } from '@/components/ui/use-toast.ts';

import { League } from '@/@types/api.types.ts';

export const RemoveButton = ({ league }: { league: League }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const {
    data,
    mutate: triggerDeleteLeague,
    isPending,
    isError,
  } = useDeleteLeagueMutation();

  useEffect(() => {
    if (data?.success) {
      setIsOpen(false);
      navigate({ to: '/my-leagues' });
    }
  }, [data, navigate]);

  useEffect(() => {
    if (isError) toast({ title: 'Error' });
  }, [isError]);

  const handleConfirmDeleteLeague = () => {
    triggerDeleteLeague({
      leagueId: league.leagueId,
    });
  };

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <DrawerTrigger asChild>
        <Button variant='primary' className='w-full gap-2'>
          <span className='font-bold'>Delete league</span>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='24'
            height='24'
            viewBox='0 0 24 24'
            fill='none'
          >
            <path
              d='M6 19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19V7H6V19ZM8 9H16V19H8V9ZM15.5 4L14.5 3H9.5L8.5 4H5V6H19V4H15.5Z'
              fill='white'
            />
          </svg>
        </Button>
      </DrawerTrigger>
      <DrawerContent
        aria-describedby={t('friendsLeagues.deleteLeagueConfirmation')}
      >
        <ModalHeader
          title={'Delete League'}
          description={t('friendsLeagues.deleteLeagueConfirmation', {
            league_name: league.title,
          })}
        />
        <div className='flex flex-col gap-2 p-4'>
          <p className='text-center'>
            {t('friendsLeagues.allFriendsWillBeRemoved')}
          </p>
          <Button
            variant='secondary'
            className='mt-4 opacity-60 hover:opacity-100'
            onClick={() => setIsOpen(false)}
          >
            {t('cancel')}
          </Button>
          <Button
            variant='primary'
            className='mt-2 w-full gap-2'
            disabled={isPending}
            onClick={handleConfirmDeleteLeague}
          >
            <span>{t('friendsLeagues.permanentlyDelete')}</span>
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  );
};
