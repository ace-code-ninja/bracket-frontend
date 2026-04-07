import { ScoreBlock } from '../components/ScoreBlock';
import { TeamBlock } from '../components/TeamBlock';
import { TeamWrapper } from '../components/TeamWrapper';
import { TeamProps } from '../index.tsx';

type AwayTeamProps = TeamProps;

export const AwayTeam = ({
  match,
  onClick,
  optionStatus,
  align,
  foundSelection,
  isBracketEnabled,
  matches,
  userWrongPick,
}: AwayTeamProps) => {
  return (
    <TeamWrapper
      align={align}
      isBracketEnabled={isBracketEnabled}
      optionStatus={optionStatus}
      onClick={onClick}
      variant='away'
    >
      <TeamBlock
        isBracketEnabled={isBracketEnabled}
        match={match}
        variant='away'
        userWrongPick={userWrongPick}
        align={align}
      />

      <ScoreBlock
        align={align}
        match={match}
        variant='away'
        optionStatus={optionStatus}
        matches={matches}
        foundSelection={foundSelection}
      />
    </TeamWrapper>
  );
};
