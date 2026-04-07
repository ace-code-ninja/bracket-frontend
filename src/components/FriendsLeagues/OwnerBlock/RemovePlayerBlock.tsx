import { Button } from '@/components/ui/button.tsx';
import { Input } from '@/components/ui/input.tsx';

import { useFriendsLeague } from '@/hooks/useFriendsLeague.ts';

export const RemovePlayerBlock = () => {
  const { isRemovePlayerMode, setIsRemovePlayerMode } = useFriendsLeague();

  const onInputChange = (e: any) => {
    console.log(e.target.value);
  };

  return (
    <>
      {isRemovePlayerMode ? (
        <div>
          <Input placeholder='Enter player name' onInput={onInputChange} />
        </div>
      ) : (
        <Button
          variant='primary'
          className='w-full gap-2'
          onClick={() => setIsRemovePlayerMode(true)}
        >
          <span>Remove player</span>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='25'
            height='24'
            viewBox='0 0 25 24'
            fill='none'
          >
            <path
              d='M10.5 4C7.18629 4 4.5 6.68629 4.5 10C4.5 13.3137 7.18629 16 10.5 16C13.8137 16 16.5 13.3137 16.5 10C16.5 6.68629 13.8137 4 10.5 4ZM2.5 10C2.5 5.58172 6.08172 2 10.5 2C14.9183 2 18.5 5.58172 18.5 10C18.5 11.8487 17.8729 13.551 16.8199 14.9056L22.2071 20.2929C22.5976 20.6834 22.5976 21.3166 22.2071 21.7071C21.8166 22.0976 21.1834 22.0976 20.7929 21.7071L15.4056 16.3199C14.051 17.3729 12.3487 18 10.5 18C6.08172 18 2.5 14.4183 2.5 10Z'
              fill='white'
            />
          </svg>
        </Button>
      )}
    </>
  );
};
