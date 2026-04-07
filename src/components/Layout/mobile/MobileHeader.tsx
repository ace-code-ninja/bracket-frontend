import { Logo } from '@/components/Logo.tsx';
import { SidebarTrigger } from '@/components/ui/sidebar.tsx';

import { AppSidebar } from './AppSidebar.tsx';

export const MobileHeader = () => {
  return (
    <div className='block md:hidden'>
      <AppSidebar />
      <div className='bg-navigation-selected px-4'>
        <div className='relative py-2 flex items-center justify-center gap-4 w-full min-h-[64px]'>
          <div className='absolute left-0 z-10 flex items-center justify-center'>
            <SidebarTrigger />
          </div>

          <Logo variant='light' />
        </div>
      </div>
    </div>
  );
};
