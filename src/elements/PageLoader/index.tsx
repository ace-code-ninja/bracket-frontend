import { Logo } from '@/components/Logo.tsx';

export const PageLoader = () => (
  <div className='fixed top-0 left-0 h-screen w-screen bg-black/80 flex items-center justify-center z-[999]'>
    <Logo className='w-40 min-h-max animate-ping' variant='light' />
  </div>
);
