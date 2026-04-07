import { env } from '@/config/env.ts';

const isDev = import.meta.env.DEV ?? env.DEBUG_MODE;

export const BreakpointDebug = () => {
  if (!isDev) return null;

  return (
    <div className='fixed top-5 right-5 z-[100] rounded bg-black/90 px-2 py-1 text-xs text-white shadow'>
      <span className='block sm:hidden'>base</span>
      <span className='hidden sm:block md:hidden'>sm</span>
      <span className='hidden md:block lg:hidden'>md</span>
      <span className='hidden lg:block xl:hidden'>lg</span>
      <span className='hidden xl:block 2xl:hidden'>xl</span>
      <span className='hidden 2xl:block'>2xl</span>
    </div>
  );
};
