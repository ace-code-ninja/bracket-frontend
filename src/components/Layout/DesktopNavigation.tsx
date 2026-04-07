import { Link } from '@tanstack/react-router';

import { Logo } from '@/components/Logo.tsx';
import { Button } from '@/components/ui/button.tsx';
import { ColorModeButton } from '@/components/ui/color-mode.tsx';

import { useAppNav } from '@/hooks/useAppNav.hook.tsx';
import { useModals } from '@/hooks/useModals.ts';

import { cn } from '@/lib/utils.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';

import { LogoutButton } from './LogoutButton.tsx';

export const DesktopNavigation = () => {
  const { headerNav } = useAppNav();
  const { auth: jwt } = useAuthStore();

  const { setIsLoginModalOpen } = useModals();
  const onLoginModalOpen = () => setIsLoginModalOpen(true);

  return (
    <header className='grid grid-cols-12 gap-2 w-full h-14 px-2 bg-header text-header-content md:px-4'>
      <div className='col-span-2 flex items-center justify-center w-36 mx-auto'>
        <Logo />
      </div>
      <div className='col-span-8'>
        <div className='flex items-center h-full px-4'>
          {headerNav.map((item) => {
            const isSignInModalAvailable = !jwt && item.isPrivateRoute;

            return (
              <Link
                className={cn(
                  'flex items-center justify-center h-full gap-1 px-4 lg:px-5 transition-all duration-300 ease-in-out',
                  'text-sm lg:text-base',
                  !item.isSelected &&
                    'hover:bg-navigation-selected/70 hover:text-navigation-content',
                  item.isSelected &&
                    'bg-navigation-selected text-navigation-content'
                )}
                key={item.linkData.to}
                onClick={isSignInModalAvailable ? onLoginModalOpen : undefined}
                to={isSignInModalAvailable ? undefined : item.linkData.to}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className='col-span-2 flex items-center justify-end'>
        <ColorModeButton />
        {jwt && (
          <Link to='/auth/profile'>
            <Button variant='link'>
              <span className='text-sm lg:text-base font-normal'>Profile</span>
            </Button>
          </Link>
        )}
        <LogoutButton variant='link' />
      </div>
    </header>
  );
};
