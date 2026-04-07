import { useNavigate } from '@tanstack/react-router';

import { Logo } from '@/components/Logo.tsx';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion.tsx';
import { Button } from '@/components/ui/button.tsx';
import { ColorModeButton } from '@/components/ui/color-mode.tsx';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar.tsx';

import { NavItem, useAppNav } from '@/hooks/useAppNav.hook.tsx';
import { useModals } from '@/hooks/useModals.ts';

import { cn } from '@/lib/utils.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';

import { LogoutButton } from '../LogoutButton.tsx';

export const AppSidebar = () => {
  const navigate = useNavigate();
  const { headerNav } = useAppNav();
  const { setIsLoginModalOpen } = useModals();
  const { setOpenMobile } = useSidebar();
  const { auth } = useAuthStore();

  const onItemClick = async (
    item: NavItem,
    isSignInModalAvailable: boolean
  ) => {
    if (isSignInModalAvailable) {
      return setIsLoginModalOpen(true);
    }

    await navigate({ to: item.linkData.to });
    setOpenMobile(false);
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <div className='flex items-center justify-between gap-4 '>
          <Logo />

          <button onClick={() => setOpenMobile(false)}>
            <svg
              width='40'
              height='40'
              viewBox='0 0 40 40'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                d='M11.1774 8.82116C10.5265 8.17029 9.47122 8.17029 8.82034 8.82116C8.16947 9.47204 8.16947 10.5273 8.82034 11.1782L17.6418 19.9996L8.82019 28.8212C8.16931 29.472 8.16931 30.5273 8.82019 31.1782C9.47106 31.8291 10.5263 31.8291 11.1772 31.1782L19.9988 22.3566L28.8204 31.1782C29.4712 31.8291 30.5265 31.8291 31.1774 31.1782C31.8282 30.5273 31.8282 29.4721 31.1774 28.8212L22.3558 19.9996L31.1772 11.1782C31.8281 10.5273 31.8281 9.47204 31.1772 8.82117C30.5263 8.17029 29.4711 8.17029 28.8202 8.82117L19.9988 17.6426L11.1774 8.82116Z'
                fill='currentColor'
              />
            </svg>
          </button>
        </div>
      </SidebarHeader>
      <SidebarContent className='py-4'>
        <Accordion type='single' collapsible>
          <SidebarMenu className='gap-1'>
            {headerNav.map((item) => {
              const isSignInModalAvailable = !auth && item.isPrivateRoute;

              if (item.type === 'accordion') {
                return (
                  <SidebarMenuItem
                    key={item.label}
                    className={cn(
                      item?.disabled && 'cursor-not-allowed text-white/50'
                    )}
                  >
                    <AccordionItem
                      value={item.label}
                      className={cn(
                        'font-semibold',
                        'border-b border-background-global/10',
                        '[&data-[state=open]: bg-white text-black]',
                        '[&[data-[state=closed]: bg-primary text-white]'
                      )}
                    >
                      <AccordionTrigger>{item.label}</AccordionTrigger>
                      <AccordionContent
                        className={cn('bg-background-global text-black')}
                      >
                        {item.subItems?.map((subItem) => (
                          <SidebarMenuItem
                            key={subItem.label}
                            className='hover:bg-background-global/10 h-12'
                          >
                            <SidebarMenuButton asChild>
                              <div
                                onClick={() =>
                                  onItemClick(subItem, isSignInModalAvailable)
                                }
                                className='text-2xl font-bold cursor-pointer rounded-none h-full hover:bg-primary/70 hover:text-white'
                              >
                                {subItem.label}
                              </div>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  </SidebarMenuItem>
                );
              }

              return (
                <SidebarMenuItem
                  key={item.label}
                  className={cn('border-b border-border h-10')}
                >
                  <SidebarMenuButton asChild className='h-full font-semibold'>
                    <div
                      onClick={() => onItemClick(item, isSignInModalAvailable)}
                      className='text-2xl font-bold cursor-pointer h-full hover:underline'
                    >
                      {/*<item.icon />*/}
                      {item.label}
                    </div>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </Accordion>
      </SidebarContent>
      <SidebarFooter>
        <ColorModeButton />
        {auth && (
          <Button
            onClick={async () => {
              await navigate({ to: '/auth/profile' });
              setOpenMobile(false);
            }}
            className='w-full text-base font-normal'
            variant='secondary'
          >
            Profile
          </Button>
        )}
        <LogoutButton variant='secondary' />
      </SidebarFooter>
    </Sidebar>
  );
};
