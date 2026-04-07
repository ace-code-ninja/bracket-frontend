import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum';

import { cn } from '@/lib/utils';

import {
  connectorEvery1nMt,
  connectorEvery2nMb,
  connectorEvery2nMt,
  connectorHeight,
  connectorMb,
  connectorMt,
} from '@/utils/bracket.util';

import { ConnectorsProps } from '.';

// Border radius by align
const getBorderRadiusClass = (align: ConferenceAlignEnum): string => {
  switch (align) {
    case ConferenceAlignEnum.right:
      return 'rounded-l-lg rounded-r-none';
    case ConferenceAlignEnum.center:
    case ConferenceAlignEnum.left:
    default:
      return 'rounded-r-lg rounded-l-none';
  }
};

// Float by align
const getFloatClass = (align: ConferenceAlignEnum): string => {
  switch (align) {
    case ConferenceAlignEnum.right:
      return 'float-right';
    case ConferenceAlignEnum.center:
    case ConferenceAlignEnum.left:
    default:
      return 'float-left';
  }
};

// Border styles by align and size
const getBorderClasses = (size: number, align: ConferenceAlignEnum): string => {
  if (size <= 1) return 'border-0';

  switch (align) {
    case ConferenceAlignEnum.right:
      return 'border-t-2 border-r-0 border-b-2 border-l-2 border-connector';
    case ConferenceAlignEnum.center:
    case ConferenceAlignEnum.left:
    default:
      return 'border-t-2 border-r-2 border-b-2 border-l-0 border-connector';
  }
};

// After pseudo-element position by align and size
const getAfterPositionStyle = (
  size: number,
  align: ConferenceAlignEnum
): React.CSSProperties => {
  if (size <= 1) return { left: '0' };

  switch (align) {
    case ConferenceAlignEnum.center:
      return { left: '12px' };
    case ConferenceAlignEnum.right:
      return { right: '12px' };
    case ConferenceAlignEnum.left:
    default:
      return { left: '12px' };
  }
};

export const ConnectorLine = ({ size, align, index = 0 }: ConnectorsProps) => {
  // Chakra _even applies to 2nd, 4th elements (1-indexed), which is odd index (0-indexed)
  const isEven = index % 2 === 1;

  // Base margins always apply
  let marginTop = connectorMt[size];
  let marginBottom = connectorMb[size];

  // Even/odd overrides (Chakra _even/_odd override base margins)
  if (isEven) {
    marginTop = connectorEvery2nMt[size];
    marginBottom = connectorEvery2nMb[size];
  } else {
    marginTop = connectorEvery1nMt[size];
  }

  return (
    <div
      data-testid='ConnectorLine'
      className={cn(
        'relative border-solid',
        getBorderRadiusClass(align),
        getFloatClass(align),
        getBorderClasses(size, align)
      )}
      style={{
        height: connectorHeight[size],
        marginTop,
        marginBottom,
        width: size > 1 ? '12px' : '100%',
      }}
    >
      {/* After pseudo-element replacement */}
      <div
        className='absolute block border-t border-b border-solid'
        style={{
          top: '50%',
          width: size > 1 ? '10px' : '100%',
          borderColor: 'var(--connector-color)',
          ...getAfterPositionStyle(size, align),
        }}
      />
    </div>
  );
};
