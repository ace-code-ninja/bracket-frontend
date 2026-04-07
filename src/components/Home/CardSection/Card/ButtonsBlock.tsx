import { Link } from '@tanstack/react-router';
import { Info } from 'lucide-react';

import { Button } from '@/components/ui/button.tsx';

import analytics from '@/hooks/GoogleAnalytics/analytics.ts';
import { useModals } from '@/hooks/useModals.ts';
import { useUserLeagues } from '@/hooks/useUserLeagues.ts';
import { useUserSelections } from '@/hooks/useUserSelections.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';
import { useGameStore } from '@/store/zustand/useGame.store.ts';

import { hasMarchMadnessFinished } from '@/utils/constants.ts';
import { isDateAfterNow, isDateBeforeNow } from '@/utils/date.utils.ts';

interface ButtonsBlockProps {
  competition: string;
  openSelectionsUtc: string;
  closeSelectionsUtc: string;
}

export const ButtonsBlock = (props: ButtonsBlockProps) => {
  const { competition, openSelectionsUtc, closeSelectionsUtc } = props;
  const { hasUserJoinedOrCreatedLeague } = useGameStore();

  const isBracketsOpened =
    isDateBeforeNow(openSelectionsUtc) && isDateAfterNow(closeSelectionsUtc);
  const isSelectionsClosed = isDateBeforeNow(closeSelectionsUtc);

  const { isUserSelectionsExists } = useUserSelections({ competition });
  const { isUserLeaguesExists } = useUserLeagues();

  const isUserMadeSelectionsButNotLeagues =
    isUserSelectionsExists && !hasUserJoinedOrCreatedLeague;

  // Do not render anything if competition is not provided
  if (!competition) return null;

  if (isSelectionsClosed) {
    if (!isUserSelectionsExists) {
      return (
        <div className='space-y-2'>
          <div className='flex items-stretch gap-2'>
            <div className='flex-1'>
              <BracketButton competition={competition} title='View Bracket' />
            </div>
            <InfoButton bracketId={competition} />
          </div>
        </div>
      );
    }

    return (
      <div className='space-y-2'>
        <div className='flex items-stretch gap-2'>
          <div className='grid grid-cols-2 gap-2 flex-1'>
            <LeaderboardButton competition={competition} />
            <BracketButton competition={competition} title='View Bracket' />
          </div>
          <InfoButton bracketId={competition} />
        </div>
      </div>
    );
  }

  if (isUserMadeSelectionsButNotLeagues) {
    return (
      <div className='space-y-2 w-full'>
        {/* Hide before BE will be ready */}
        {/* <LeagueButton
          title={isUserLeaguesExists ? 'My Pools' : 'Create/Join Pool'}
        /> */}
        <div className='flex items-stretch gap-2'>
          <div className='flex-1'>
            <BracketButton competition={competition} title='Edit Bracket' />
          </div>
          <InfoButton bracketId={competition} />
        </div>
      </div>
    );
  }

  if (isBracketsOpened && !isUserSelectionsExists) {
    // Render Enter Now button if brackets are opened and user selections are not created
    return (
      <div className='space-y-2'>
        <div className='flex items-stretch gap-2'>
          <div className='flex-1'>
            <BracketButton competition={competition} title='Enter Now' />
          </div>
          <InfoButton bracketId={competition} />
        </div>
      </div>
    );
  }

  return null;
};

const BracketButton = ({
  competition,
  title = 'Bracket',
}: {
  competition: string;
  title?: string;
}) => {
  const { auth } = useAuthStore();

  const { setIsLoginModalOpen } = useModals();
  const onLoginModalOpen = () => setIsLoginModalOpen(true);

  const onLinkClick = () => {
    analytics.sendEvent({
      event: 'button_clicked',
      button_text: title,
      tournament_name: competition,
      page_name: 'home',
    });
  };

  return (
    <Link
      onClick={hasMarchMadnessFinished || auth ? onLinkClick : onLoginModalOpen}
      from='/'
      to={hasMarchMadnessFinished || auth ? `/bracket/$id` : undefined}
      params={{ id: competition }}
      className='flex flex-1'
    >
      <Button variant='primary' className='w-full py-3 px-6'>
        {title}
      </Button>
    </Link>
  );
};

const LeaderboardButton = ({ competition }: { competition: string }) => {
  const { auth } = useAuthStore();

  const { setIsLoginModalOpen } = useModals();
  const onLoginModalOpen = () => setIsLoginModalOpen(true);

  return (
    <Link
      onClick={!auth ? onLoginModalOpen : undefined}
      from='/'
      to={!auth ? undefined : `/leaderboard/$bracketId`}
      params={{ bracketId: competition }}
      className='flex flex-1'
    >
      <Button
        variant='secondary'
        className='w-full py-3 px-6 backdrop-blur-sm font-semibold transition-all duration-200 transform'
      >
        Leaderboard
      </Button>
    </Link>
  );
};

const LeagueButton = ({ title }: { title: string }) => {
  const { auth } = useAuthStore();

  const { setIsLoginModalOpen } = useModals();
  const onLoginModalOpen = () => setIsLoginModalOpen(true);

  return (
    <Link
      onClick={!auth ? onLoginModalOpen : undefined}
      from='/'
      to={!auth ? undefined : `/my-leagues`}
      className='flex flex-1'
    >
      <Button
        variant='secondary'
        className='w-full py-3 px-6 backdrop-blur-sm font-semibold transition-all duration-200 transform'
      >
        {title}
      </Button>
    </Link>
  );
};

const InfoButton = ({ bracketId }: { bracketId: string }) => {
  return (
    <Link
      from='/'
      to='/info'
      search={{ bracketId }}
      className='flex items-center justify-center'
    >
      <Info className='w-10 h-10 hover:text-primary transition-colors' />
    </Link>
  );
};
