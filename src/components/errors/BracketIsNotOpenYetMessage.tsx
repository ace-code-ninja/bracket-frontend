import { Link } from '@tanstack/react-router';
import { CalendarClock, Home, Trophy } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { useCommonBracketSettings } from '@/hooks/useCommonBracketSettings';

export const BracketIsNotOpenYetMessage = ({
  page = 'bracket',
}: {
  page?: 'leaderboard' | 'bracket';
}) => {
  const { openSelectionsFormattedDate } = useCommonBracketSettings();

  const config = {
    leaderboard: {
      title: 'Leaderboard Coming Soon',
      icon: Trophy,
      description:
        'The leaderboard will be available once the competition begins.',
    },
    bracket: {
      title: 'Let the Competition Begin',
      icon: CalendarClock,
      description: `Sign up to play and get one step closer to the action.
Brackets are going live soon, and we cannot wait to tip things off. Keep an eye on your inbox. You will be the first to know when it is time to lock in your picks and compete for bragging rights.`,
    },
  };

  const { title, icon: Icon, description } = config[page];

  return (
    <div className='absolute inset-0 w-full py-16 px-6'>
      <div className='bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-8 md:p-12 text-center border border-zinc-200 dark:border-zinc-700'>
        <div className='inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/50 mb-6'>
          <Icon className='w-10 h-10' />
        </div>

        <h1 className='heading-1 mb-4'>{title}</h1>

        <p className='text-zinc-600 dark:text-zinc-400 text-lg'>
          {description}
        </p>

        {page === 'bracket' && openSelectionsFormattedDate && (
          <div className='mt-6'>
            <p className='text-zinc-500 dark:text-zinc-400 text-sm mb-2'>
              Bracket will open:
            </p>
            <div className='inline-flex items-center gap-2 bg-select/80 dark:bg-select/20 dark:text-select px-4 py-2 rounded-full font-medium'>
              <CalendarClock className='w-5 h-5' />
              <span>{openSelectionsFormattedDate}</span>
            </div>
          </div>
        )}

        <div className='mt-6'>
          <Link to='/'>
            <Button variant='secondary' className='gap-2'>
              <Home className='w-4 h-4' />
              Go to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
