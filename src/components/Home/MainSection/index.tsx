import { PropsWithChildren } from 'react';

import { useNavigate } from '@tanstack/react-router';

import { Button } from '@/components/ui/button.tsx';

import analytics from '@/hooks/GoogleAnalytics/analytics.ts';
import { useCommonBracketSettings } from '@/hooks/useCommonBracketSettings';
import { useHeroSection } from '@/hooks/useHeroSection';

import { cn } from '@/lib/utils.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';

import { hasMarchMadnessFinished } from '@/utils/constants.ts';

import { getTitle } from './getTitle';

export const MainSection = () => {
  const { auth } = useAuthStore();
  const navigate = useNavigate();

  const { mobileBackground, desktopBackground } = useHeroSection();

  return (
    <section
      className={cn(
        'relative flex flex-col gap-6 items-center justify-center p-6 text-center',
        'bg-cover bg-center',
        'md:bg-primary md:text-white md:text-center md:flex-row md:gap-32 md:py-12'
      )}
      style={{
        backgroundImage: `url(${mobileBackground})`,
      }}
    >
      {/* Desktop background - shown only on md+ screens */}
      <div
        className='hidden md:block absolute inset-0 -z-10'
        style={{
          backgroundImage: `url(${desktopBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div
        id='gradient-overlay'
        className='absolute inset-0 bg-[linear-gradient(180deg,_rgba(0,_0,_0,_0.00)_0%,_rgba(0,_0,_0,_0.70)_60%,_rgba(0,_0,_0,_0.90)_100%)]'
      />
      <div className='relative grid gap-6 md:w-[735px] order-1 md:order-2'>
        <Content />

        {!auth && (
          <div className='flex gap-4 w-full'>
            <Button
              onClick={() => {
                analytics.sendEvent({
                  event: 'button_clicked',
                  button_text: 'SIGN IN',
                  page_name: 'home',
                });
                navigate({ to: '/auth/login' });
              }}
              className='flex-1 bg-white text-black hover:bg-success hover:border-success hover:text-black border-white'
              variant='primary'
            >
              SIGN IN
            </Button>
            <Button
              onClick={() => {
                analytics.sendEvent({
                  event: 'button_clicked',
                  button_text: 'REGISTER',
                  page_name: 'home',
                });
                navigate({ to: '/auth/signup' });
              }}
              className='flex-1 bg-transparent text-white border-2 border-white hover:border-success hover:text-success'
              variant='secondary'
            >
              REGISTER
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

const Title = ({ children }: PropsWithChildren) => (
  <h1 className='heading-1 uppercase text-white text-left md:text-center'>
    {children}
  </h1>
);
const SubTitle = ({ children }: PropsWithChildren) => (
  <p className='heading-3 text-white text-left md:text-center'>{children}</p>
);
const AdditionalText = ({ children }: PropsWithChildren) => (
  <p className='heading-4 text-white text-left md:text-center'>{children}</p>
);

const Content = () => {
  const { auth } = useAuthStore();
  const {
    isBracketsOpened,
    isUserSelectionsExists,
    hasUserJoinedOrCreatedLeague,
    hasTheDeadlinePassed,
    isUsersScoreAvailable,
    submitBracketDeadline,
    openSelectionsFormattedDate,
  } = useCommonBracketSettings();

  const areTheLeaderboardScoresBeingCalculatedOrUpdated = false; // TODO get from BE

  const texts = getTitle();

  // if (hasMarchMadnessFinished) {
  //   return (
  //     <>
  //       <Title>Thanks for playing!</Title>
  //       <SubTitle>
  //         This year's March Madness Bracket Challenge has now concluded. Winners
  //         will be contacted shortly.
  //       </SubTitle>
  //       <p>See you next year!</p>
  //     </>
  //   );
  // }

  // if (isUsersScoreAvailable) {
  //   return (
  //     <>
  //       <Title>The Bracket's are LIVE</Title>
  //       <SubTitle>
  //         Great job! Make sure to check out your overall leaderboard ranking and
  //         your mini-pool!
  //       </SubTitle>
  //     </>
  //   );
  // }

  if (areTheLeaderboardScoresBeingCalculatedOrUpdated) {
    return (
      <>
        <Title>Leaderboards are currently updating</Title>
        <SubTitle>
          Please come back soon to check your standings once the scores have
          finished calculating!
        </SubTitle>
      </>
    );
  }

  if (hasTheDeadlinePassed) {
    // if (isUserSelectionsExists) {
    //   return (
    //     <>
    //       <Title>You're locked in!</Title>
    //       <SubTitle>
    //         Check out all the latest odds and markets on the NCAAB March Madness
    //         tournament over at [web link]
    //       </SubTitle>
    //     </>
    //   );
    // }

    return (
      <>
        <Title>Sorry you are late to the party!</Title>
        <SubTitle>
          This year's March Madness Bracket Challenge has already started and
          entries are now closed.
        </SubTitle>
      </>
    );
  }

  // Open Selections Date is not passed yet
  if (!isBracketsOpened) {
    if (auth) {
      return (
        <>
          <Title>You’re In. Let the Competition Begin.</Title>
          <SubTitle>Thanks for signing up.</SubTitle>
          <AdditionalText>
            Make your picks, follow the matchups, and track your place on the
            Leaderboard as the competition unfolds. Will you be the champion?
          </AdditionalText>
        </>
      );
    }
    return (
      <>
        <Title>Let the Competition Begin</Title>
        <SubTitle>
          Sign up to play and get one step closer to the action.
        </SubTitle>
        <AdditionalText>
          Brackets are going live soon, and we cannot wait to tip things off.
          Keep an eye on your inbox. You will be the first to know when it is
          time to lock in your picks and compete for bragging rights.
        </AdditionalText>
      </>
    );
  }

  // if (isUserSelectionsExists) {
  //   return (
  //     <>
  //       <Title>Create and join a mini-pool!</Title>
  //       <SubTitle>
  //         Create your own bracket pool or join a pre-made pool to take on your
  //         friends, family and colleagues!
  //       </SubTitle>
  //     </>
  //   );
  // }

  // if (hasUserJoinedOrCreatedLeague) {
  //   return (
  //     <>
  //       <Title>Thinking of altering your bracket?</Title>
  //       <SubTitle>
  //         You can make changes to your bracket until {submitBracketDeadline}.
  //       </SubTitle>
  //       {/* <AdditionalText>
  //         Don't forget, you can create or join up to 10 mini-pools to challenge
  //         your rivals!
  //       </AdditionalText> */}
  //     </>
  //   );
  // }

  // selectionsOpened
  if (isBracketsOpened && !isUserSelectionsExists && !hasTheDeadlinePassed) {
    return (
      <>
        <Title>{texts.selectionsOpened.title}</Title>
        <SubTitle>{texts.selectionsOpened.subtitle}</SubTitle>
        <AdditionalText>
          {texts.selectionsOpened.body?.replace(
            '{submitBracketDeadline}',
            submitBracketDeadline
          )}
        </AdditionalText>
      </>
    );
  }

  return (
    <>
      <Title>Let the Competition Begin</Title>
      <SubTitle>
        Sign up to play and get one step closer to the action.
      </SubTitle>
      <AdditionalText>
        Brackets are going live soon, and we cannot wait to tip things off. Keep
        an eye on your inbox. You will be the first to know when it is time to
        lock in your picks and compete for bragging rights.
      </AdditionalText>
    </>
  );
};
