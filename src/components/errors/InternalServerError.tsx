import { Link, useRouterState } from '@tanstack/react-router';

export const InternalServerError = () => {
  const router = useRouterState();
  const { pathname } = router.location;
  return (
    <div className='grid min-h-full place-items-center rounded-lg bg-secondary px-6 py-24 sm:py-32 lg:px-8'>
      <div className='text-center'>
        <p className='font-semibold text-accent'>500</p>
        <h1 className='font-gobold mt-4 text-3xl font-bold text-white sm:text-5xl'>
          Internal Server Error
        </h1>
        <p className='mt-6 text-base leading-7 text-slate-400'>
          Whoops we pulled the goalie too early, Please wait while he returns
        </p>
        <div className='mt-10 flex items-center justify-center gap-x-6'>
          {pathname === '/' ? (
            <Link
              to='/'
              className='rounded-lg bg-secondary px-4 py-2 text-accent transition-all ease-in hover:bg-accent hover:text-white active:bg-accent active:text-white'
            >
              Go to lobby
            </Link>
          ) : (
            <Link
              to='/'
              className='rounded-lg bg-secondary px-4 py-2 text-accent transition-all ease-in hover:bg-accent hover:text-white active:bg-accent active:text-white'
            >
              Go to home
            </Link>
          )}
          <a href='#' className='text-sm font-semibold text-accent'>
            Contact support <span aria-hidden='true'>&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  );
};
