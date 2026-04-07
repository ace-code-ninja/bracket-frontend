import { ClearButton } from './ClearButton';
import { RandomButton } from './RandomButton';

export const DesktopButtonsBlock = () => {
  return (
    <div className='absolute z-50 top-0 right-0 p-2 gap-4 grid'>
      <RandomButton />
      {/*<FavsButton />*/}
      <ClearButton />
    </div>
  );
};
