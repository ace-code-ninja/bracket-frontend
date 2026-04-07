import { Outlet, createFileRoute } from '@tanstack/react-router';

import { env } from '@/config/env';

export const Route = createFileRoute('/auth/_authLayout')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      {/* Mobile */}
      <div className='block md:hidden px-4 h-full'>
        <Outlet />
      </div>

      {/* Desktop */}
      <div className='hidden md:block min-h-svh h-full'>
        <div className='grid grid-cols-2 grid-items-center h-full'>
          <div className='px-20 pb-10'>
            <Outlet />
          </div>
          <div className='h-full relative'>
            <img
              src={`${env.ASSETS_STORAGE_URL}/auth-bg.jpg`}
              className='w-full h-full object-cover object-right-bottom'
            />
          </div>
        </div>
      </div>
    </>
  );
}
