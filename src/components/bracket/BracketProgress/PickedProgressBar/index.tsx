import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook';

interface PickedProgressBarProps {
  value: number | string;
}
export const PickedProgressBar = ({ value }: PickedProgressBarProps) => {
  const { bracketSetting } = useMatchesStore();
  const primaryColor = bracketSetting?.theme?.primaryColor;

  return (
    <div className='flex items-center bg-[#C5D0D4] rounded-[8px] h-[4px] w-full'>
      <div
        className='rounded-[8px] h-[4px]'
        style={{
          width: `${value}%`,
          backgroundColor: primaryColor || '#F5A623',
        }}
      />
    </div>
  );
};
