import { PropsWithChildren } from 'react';

import { cn } from '@/lib/utils.ts';

// Used for Leaderboard, Leagues, and Info pages
export const DesktopContainer = ({ children }: PropsWithChildren) => {
  return (
    <div className='relative md:shadow-lg md:dark:shadow-white/10 md:w-full md:max-w-screen-md md:mx-auto md:rounded-xl md:mt-6 md:mb-6 lg:max-w-screen-lg'>
      {/* Container */}
      <div className={cn('max-w-screen-md mx-auto')}>{children}</div>
    </div>
  );
};
