import { Link } from '@tanstack/react-router';
import { ChevronLeft } from 'lucide-react';

import { cn } from '@/lib/utils.ts';

type Props = {
  backLink?: string;
  percentageFilled?: number;
  title: string;
};

export const AuthHeader = ({
  backLink,
  percentageFilled = 0,
  title,
}: Props) => {
  const width = isNaN(percentageFilled) ? '0%' : `${percentageFilled}%`;
  return (
    <>
      <div className='bg-[#C5D0D4] h-1.5 w-full rounded-lg md:mt-10'>
        <div
          className='bg-select h-full rounded-lg duration-1000 transition-all ease-in-out'
          style={{
            width,
          }}
        />
      </div>
      <div className={cn('flex items-center gap-2 md:mt-10 mt-5')}>
        {/* Back Button to /auth/login */}
        {backLink && (
          <Link
            to={backLink}
            className={cn(
              'group flex h-full w-10 items-center justify-center rounded-full transition-all ease-in md:h-fit md:justify-start md:hover:bg-transparent md:active:bg-transparent'
            )}
          >
            <ChevronLeft className='h-6 w-6 transition-all ease-in hover:-translate-x-1' />
          </Link>
        )}

        <h2 className='font-heading text-[40px] italic uppercase font-extrabold w-full'>
          {title}
        </h2>
      </div>
    </>
  );
};
