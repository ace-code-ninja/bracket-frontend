import { useEffect, useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';

import { useJoinLeagueMutation } from '@/api/leagues/join.ts';

import { Spinner } from '@/assets/icons/Spinner.tsx';

import { ModalHeader } from '@/components/ModalHeader.tsx';
import { Button, ButtonProps } from '@/components/ui/button.tsx';
import { Drawer, DrawerContent } from '@/components/ui/drawer.tsx';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
} from '@/components/ui/form.tsx';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp.tsx';
import { toast } from '@/components/ui/use-toast.ts';

import { useModals } from '@/hooks/useModals.ts';

import { cn } from '@/lib/utils.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';

const FormSchema = z.object({
  code: z.string().min(6),
});

type Props = ButtonProps & {};

export const JoinLeagueButton = ({ variant = 'primary' }: Props) => {
  const { auth } = useAuthStore();
  const { setIsLoginModalOpen } = useModals();

  //* State
  const [isOpen, setIsOpen] = useState(false);
  const [canSubmit, setCanSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  //* Translations
  const { t } = useTranslation();

  //* Mutations
  const { mutate: joinLeague, isPending } = useJoinLeagueMutation({
    mutationConfig: {
      onSuccess: (data) => {
        // Enable submit button
        setIsSubmitting(false);

        if (!data.success) {
          return toast({
            title: t('joinLeague.error.title'),
            description: t('joinLeague.error.message'),
            variant: 'destructive',
          });
        }

        setIsOpen(false);
        toast({
          title: t('joinLeague.success.title'),
          description: t('joinLeague.success.message'),
          variant: 'success',
        });
      },
      onMutate: () => {
        setIsSubmitting(true);
      },
      onError: (error) => {
        console.error('Error:', error);
        toast({
          title: t('joinLeague.error.title'),
          description: t('joinLeague.error.message'),
          variant: 'destructive',
        });
        setIsSubmitting(false);
      },
    },
  });

  //* Form
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      code: '',
    },
  });
  const watchCode = form.watch('code');

  // Form State Effects
  useEffect(() => {
    if (watchCode.length === 6) {
      setCanSubmit(true);
    } else {
      setCanSubmit(false);
    }
  }, [watchCode]);

  const handleSubmit = form.handleSubmit((data) => {
    if (data.code.length !== 6) {
      toast({
        title: t('shareJoinLeague.error.codeLength'),
        description: t('shareJoinLeague.error.codeLengthDescription'),
        variant: 'destructive',
      });
      return;
    }

    joinLeague(data);
  });

  const onJoinTriggerClick = () => {
    if (!auth) return setIsLoginModalOpen(true);
    setIsOpen(true);
  };

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen}>
      <Button
        className='w-full flex-1'
        variant={variant}
        onClick={onJoinTriggerClick}
      >
        {t('friendsLeagues.joinLeague')}
      </Button>

      <DrawerContent
        className='px-4 top-0 bottom-auto'
        aria-describedby={t('friendsLeagues.joinFriendLeague')}
      >
        <ModalHeader
          title={t('friendsLeagues.joinFriendLeague')}
          description={t('friendsLeagues.enterPIN')}
        />
        <Form {...form}>
          <form onSubmit={handleSubmit}>
            <div className={'my-8'}>
              <FormField
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <InputOTP maxLength={6} {...field}>
                        <InputOTPGroup>
                          <InputOTPSlot index={0} />
                          <InputOTPSlot index={1} />
                          <InputOTPSlot index={2} />
                          <InputOTPSlot index={3} />
                          <InputOTPSlot index={4} />
                          <InputOTPSlot index={5} />
                        </InputOTPGroup>
                      </InputOTP>
                    </FormControl>
                  </FormItem>
                )}
                name='code'
                control={form.control}
              />
            </div>

            <Button
              type='submit'
              className='flex w-full items-center justify-center gap-2 transition-all ease-in'
              disabled={isPending || !canSubmit || isSubmitting}
              variant='primary'
            >
              {t('friendsLeagues.joinLeague')}
              <Spinner
                className={cn(
                  'hidden h-4 w-4 text-white opacity-0 transition-all ease-in',
                  isSubmitting && 'block opacity-100'
                )}
              />
            </Button>
          </form>
        </Form>
      </DrawerContent>
    </Drawer>
  );
};
