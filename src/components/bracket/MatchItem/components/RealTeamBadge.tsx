import { cn } from '@/lib/utils';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook';

import { getContrastColor } from '@/utils/color.util';

import { RealTeamType } from '@/@types/api.types';

const DEFAULT_CORRECT_COLOR = '#C0E700';

interface RealTeamBadgeProps {
  realTeam: RealTeamType;
  variant: 'home' | 'away';
  isRightAlign?: boolean;
}

export const RealTeamBadge = ({
  realTeam,
  variant,
  isRightAlign = false,
}: RealTeamBadgeProps) => {
  const { bracketSetting } = useMatchesStore();

  const correctColor =
    bracketSetting?.theme?.correctColor ?? DEFAULT_CORRECT_COLOR;

  const absoluteHorizontalClass = isRightAlign ? 'right-[28px]' : 'left-[28px]';

  const getRealTeamStyle = (): React.CSSProperties => {
    if (realTeam.isWinner) {
      return {
        outline: `2px solid ${correctColor}`,
        outlineOffset: '-2px',
      };
    }
    return {};
  };

  return (
    <div
      className={cn(
        'absolute flex items-center gap-1 text-[9px] font-normal w-28 px-[3px] rounded-[4px] z-10',
        absoluteHorizontalClass,
        variant === 'home' ? 'bottom-5' : 'top-5',
        'bg-bracket-cell text-bracket-cell-content border-[1px] border-white'
      )}
      style={getRealTeamStyle()}
    >
      {realTeam.teamLogo && (
        <img
          alt={realTeam.teamName ?? ''}
          className='h-[12px] w-[12px] rounded-full shrink-0'
          src={realTeam.teamLogo}
        />
      )}
      <span className='line-clamp-1'>{realTeam.teamName}</span>
      {realTeam.isWinner && (
        <span
          className='shrink-0 text-[8px] font-bold leading-none px-[3px] py-[1px] rounded-[3px] ml-auto'
          style={{
            backgroundColor: correctColor,
            color: getContrastColor(correctColor),
          }}
        >
          WIN
        </span>
      )}
    </div>
  );
};
