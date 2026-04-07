import { PropsWithChildren, useMemo } from 'react';

import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum.ts';

import { useSettings } from '@/hooks/useSettings.hook.ts';

import { cn } from '@/lib/utils.ts';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook';

import { isFinalConfMatchAndNoSelection } from '@/utils/bracket.util.ts';
import { getContrastColor } from '@/utils/color.util';

import { OptionStatusType } from '@/@types/custom.types.ts';

const DEFAULT_CORRECT_COLOR = '#C0E700';

export const TeamWrapper = ({
  align,
  children,
  isBracketEnabled,
  optionStatus,
  onClick,
  variant,
  hasRealTeam = false,
}: PropsWithChildren & {
  align: ConferenceAlignEnum;
  isBracketEnabled: boolean;
  optionStatus: OptionStatusType;
  onClick: () => void;
  variant: 'home' | 'away';
  hasRealTeam?: boolean;
}) => {
  const { isMobile } = useSettings();
  const { bracketSetting } = useMatchesStore();

  const isFinalConfMatchAndNoSel = useMemo(
    () => isFinalConfMatchAndNoSelection(optionStatus, align),
    [align, optionStatus]
  );

  const getStatusStyle = (): React.CSSProperties => {
    switch (optionStatus) {
      case 'selection':
        return {
          backgroundColor: bracketSetting?.theme?.primaryColor,
          color: getContrastColor(bracketSetting?.theme?.primaryColor),
        };
      case 'correct': {
        const correctColor =
          bracketSetting?.theme?.correctColor ?? DEFAULT_CORRECT_COLOR;
        return {
          backgroundColor: correctColor,
          color: getContrastColor(correctColor),
        };
      }
      case 'winner': {
        const correctColor =
          bracketSetting?.theme?.correctColor ?? DEFAULT_CORRECT_COLOR;
        // Visually distinct from 'correct': outlined with bracket-cell bg, not filled
        return {
          outline: `2px solid ${correctColor}`,
          outlineOffset: '-2px',
        };
      }
      default:
        return {};
    }
  };

  return (
    <div
      className={cn(
        'flex items-center justify-between gap-[8px] min-h-[34px] relative p-[4px]',
        isBracketEnabled ? 'cursor-pointer' : 'cursor-not-allowed',
        align === ConferenceAlignEnum.right && 'flex-row-reverse',
        {
          'rounded-tr-[4px]': variant === 'home',
          'rounded-br-[4px]': variant === 'away',

          // BG colors
          'bg-bracket-cell text-bracket-cell-content':
            (isFinalConfMatchAndNoSel && !isMobile) ||
            optionStatus === 'none' ||
            optionStatus === 'winner',
          'bg-error text-error-content':
            optionStatus === 'incorrect' ||
            optionStatus === 'eliminated' ||
            hasRealTeam,
          'bg-grey-50': optionStatus === 'locked',
        }
      )}
      style={getStatusStyle()}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
