import { Button } from '@/components/ui/button.tsx';

import { useModals } from '@/hooks/useModals.ts';

import { League } from '@/@types/api.types.ts';

import { ShareLeagueModal } from './ShareLeagueModal.tsx';

export const ShareLeagueButton = ({ league }: { league: League }) => {
  const { isShareModalOpen, setIsShareModalOpen } = useModals();

  return (
    <>
      <Button
        variant='primary'
        className='w-full gap-2'
        onClick={() => {
          setIsShareModalOpen(true);
        }}
      >
        <span className='font-bold'>Share pool</span>
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width='25'
          height='24'
          viewBox='0 0 25 24'
          fill='none'
        >
          <path
            d='M12.5002 18.4355V14.1452C7.04895 14.1452 3.6802 19.4774 2.7002 21.5C2.7002 14.7581 4.9052 7.89355 12.5002 6.79032V2.5L22.3002 10.6516L12.5002 18.4355Z'
            fill='white'
          />
        </svg>
      </Button>

      <ShareLeagueModal
        onClose={() => setIsShareModalOpen(false)}
        isOpen={isShareModalOpen}
        {...league}
      />
    </>
  );
};
