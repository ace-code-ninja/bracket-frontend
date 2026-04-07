import { PropsWithChildren } from 'react';

import { BreakpointDebug } from '@/components/dev/BreakpointDebug.tsx';
import { SidebarProvider } from '@/components/ui/sidebar.tsx';

import { DesktopNavigation } from './DesktopNavigation.tsx';
import { Footer } from './Footer.tsx';
import { MobileHeader } from './mobile/MobileHeader.tsx';

export const Layout = ({ children }: PropsWithChildren) => {
  return (
    <main className='relative min-h-screen flex flex-col pb-12'>
      {/*Mobile */}
      <MobileLayout>{children}</MobileLayout>

      {/* Desktop */}
      <DesktopLayout>{children}</DesktopLayout>

      <div className='fixed bottom-0 left-0 right-0 z-50'>
        <Footer />
      </div>

      <BreakpointDebug />
    </main>
  );
};

function MobileLayout({ children }: PropsWithChildren) {
  return (
    <div
      id='mobile-layout'
      className='bg-background-global dark:bg-zinc-800 w-full block md:hidden flex-1'
    >
      <SidebarProvider>
        <MobileHeader />
        {children}
      </SidebarProvider>
    </div>
  );
}

function DesktopLayout({ children }: PropsWithChildren) {
  return (
    <div
      id='desktop-layout'
      className='bg-background-global dark:bg-zinc-800 w-full hidden md:flex md:flex-col flex-1'
    >
      <DesktopNavigation />
      {children}
    </div>
  );
}
