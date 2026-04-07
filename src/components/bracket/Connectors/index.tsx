import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum';

import { cn } from '@/lib/utils.ts';

import { BRACKET_PT } from '@/utils/bracket.util';

import { ConnectorLine } from './ConnectorLine';

export interface ConnectorsProps {
  align: ConferenceAlignEnum;
  index?: number;
  size: number; // 16 | 8 | 4 | 2 | 1
}

export const Connectors = ({ size, align }: ConnectorsProps) => {
  return (
    <div className={cn('block w-[22px]', BRACKET_PT)}>
      {Array.from({ length: size > 1 ? size / 2 : size }, (_, i) => i + 1).map(
        (x, index) => (
          <ConnectorLine align={align} key={x} size={size} index={index} />
        )
      )}
    </div>
  );
};
