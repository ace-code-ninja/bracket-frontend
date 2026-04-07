import { LeaderboardItemData } from '@/@types/api.types';

import { ClickableWrapper } from './ClickableWrapper';
import { RowUI } from './RowUI';

export interface LeaderBoardItemProps extends LeaderboardItemData {
  isCurrentTournamentEnded?: boolean;
  variant?: 'current';
  isClickable?: boolean;
  index: number;
}

export const LeaderBoardItem = ({
  index,
  isClickable = false,
  ...leaderboardItem
}: LeaderBoardItemProps) => {
  return isClickable ? (
    <ClickableWrapper userId={leaderboardItem.userId}>
      <RowUI index={index} {...leaderboardItem} />
    </ClickableWrapper>
  ) : (
    <RowUI index={index} {...leaderboardItem} />
  );
};
