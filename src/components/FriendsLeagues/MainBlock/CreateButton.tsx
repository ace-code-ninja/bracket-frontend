import { ChangeEvent, useEffect, useMemo, useState } from 'react';

import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { useCheckLeagueName } from '@/api/leagues/checkLeagueName.ts';
import { useCreateLeagueMutation } from '@/api/leagues/createLeague.ts';

import { ModalHeader } from '@/components/ModalHeader.tsx';
import { Button } from '@/components/ui/button.tsx';
import { Drawer, DrawerContent } from '@/components/ui/drawer.tsx';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/use-toast.ts';

import { useModals } from '@/hooks/useModals.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';

import { useCheckBlockPhrase } from '../useCheckBlockPhrase.ts';

export const CreateButton = () => {
  const { auth } = useAuthStore();
  const { setIsLoginModalOpen } = useModals();

  const { t } = useTranslation();
  const navigate = useNavigate({ from: '/' });
  const [isOpen, setIsOpen] = useState(false);
  const [leagueName, setLeagueName] = useState('');
  const isNameAllowed = useCheckBlockPhrase(leagueName);
  const { mutate: triggerCreateLeague, data } = useCreateLeagueMutation();
  const { refetch: triggerCheckLeagueName, isLoading: isLoadingName } =
    useCheckLeagueName({ name: leagueName });

  const code = useMemo(() => data?.code, [data]);

  useEffect(() => {
    if (code) {
      navigate({
        to: `/league/${code}`,
      });
    }
    //   eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  const updateLeagueName = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    const message = value.slice(0, 20);
    setLeagueName(message);
  };

  const handleCreateLeague = async () => {
    const { data } = await triggerCheckLeagueName();

    if (data?.exists) {
      return toast({
        title: t('friendsLeagues.youAreTryingToCreateNameAlreadyUsed'),
        variant: 'destructive',
      });
    }

    triggerCreateLeague({ title: leagueName });
  };

  const isButtonDisabled = useMemo(
    () => leagueName.length < 4 || !isNameAllowed || isLoadingName,
    [leagueName, isNameAllowed, isLoadingName]
  );

  const onCreateTriggerClick = () => {
    if (!auth) return setIsLoginModalOpen(true);
    setIsOpen(true);
  };

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <Button variant='primary' onClick={onCreateTriggerClick}>
        {t('friendsLeagues.createNewLeague')}
      </Button>

      <DrawerContent
        className='px-4 top-0 bottom-auto'
        aria-describedby={t('friendsLeagues.friendsLeagueName')}
      >
        <ModalHeader
          title={t('friendsLeagues.createFriendLeague')}
          description={t('friendsLeagues.friendsLeagueName')}
        />

        <div className={'my-8'}>
          <Input
            variant='secondary'
            className='w-full text-center'
            placeholder={t('friendsLeagues.enterName')}
            minLength={4}
            maxLength={20}
            onChange={updateLeagueName}
            value={leagueName}
          />
        </div>

        <Button
          disabled={isButtonDisabled}
          type='submit'
          variant='primary'
          onClick={handleCreateLeague}
        >
          {t('friendsLeagues.createLeague')}
        </Button>
      </DrawerContent>
    </Drawer>
  );
};
