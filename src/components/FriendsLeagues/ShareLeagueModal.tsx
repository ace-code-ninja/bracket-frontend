import { useCallback, useMemo } from 'react';

import { Copy, Share } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { ModalHeader } from '@/components/ModalHeader.tsx';
import { Button } from '@/components/ui/button.tsx';
import { Drawer, DrawerContent } from '@/components/ui/drawer.tsx';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp.tsx';
import { toast } from '@/components/ui/use-toast.ts';

import { env } from '@/config/env.ts';
import { config } from '@/config/index.ts';

import { League } from '@/@types/api.types.ts';

interface ShareLeagueModalProps extends League {
  isOpen: boolean;
  onClose: () => void;
  code: string;
}

export const ShareLeagueModal = ({
  isOpen,
  onClose,
  code,
  leagueId,
}: ShareLeagueModalProps) => {
  const { t } = useTranslation();

  const { url, text, message } = createCopyMessage(code, leagueId);

  const handleCopyCode = useCallback(() => {
    navigator.clipboard
      .writeText(message)
      .then(() => toast({ title: 'Code copied to clipboard' }))
      .catch(() => toast({ title: `Code: ${code}` }));
  }, [code]);

  const data = useMemo<ShareData>(
    () => ({
      url,
      text,
      //title: "Title",
    }),
    [code]
  );

  return (
    <Drawer open={isOpen} onOpenChange={onClose}>
      <DrawerContent
        className='gap-4 px-4 top-0 bottom-auto'
        aria-describedby={'share-code-modal'}
      >
        <ModalHeader
          title={t('friendsLeagues.success')}
          description={t('friendsLeagues.showThisPINToInviteFriends')}
        />

        {/* Code Block*/}
        <div className={'mt-4'}>
          <InputOTP
            maxLength={6}
            disabled={true}
            value={code}
            containerClassName='has-[:disabled]:opacity-100'
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>

        <div className='flex gap-2'>
          <Button
            variant='primary'
            className='w-full gap-2'
            onClick={handleCopyCode}
          >
            <Copy />
            <span>{t('friendsLeagues.copyBtnText')}</span>
          </Button>
          <Button
            className='w-full gap-2'
            disabled={!navigator.share}
            onClick={() => navigator.share(data)}
            variant='primary'
          >
            <Share />
            <span>{t('friendsLeagues.shareBtnText')}</span>
          </Button>
        </div>

        <p className='text-center text-[12px] text-gray'>
          {t('friendsLeagues.youCanAlwaysShareYourCode')}
        </p>

        <Button variant='primary' onClick={onClose}>
          {t('friendsLeagues.viewLeague')}
        </Button>
      </DrawerContent>
    </Drawer>
  );
};

function createCopyMessage(code: string, leagueId: number) {
  const url = config.isIframe
    ? env.IFRAME_LOCATION_URL
    : `${window.location.origin}/my-leagues/${leagueId}`;

  const text = `Join my bracket pool using the code ${code}.`;

  const message = `${text}

${url}`;

  return {
    url,
    text,
    message,
  };
}
