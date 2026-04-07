import { ScoreBlock } from '../components/ScoreBlock';
import { TeamBlock } from '../components/TeamBlock';
import { TeamWrapper } from '../components/TeamWrapper';
import { TeamProps } from '../index.tsx';

type HomeTeamProps = TeamProps;

export const HomeTeam = ({
  match,
  onClick,
  optionStatus,
  align,
  foundSelection,
  isBracketEnabled,
  matches,
  userWrongPick,
}: HomeTeamProps) => {
  return (
    <TeamWrapper
      align={align}
      isBracketEnabled={isBracketEnabled}
      optionStatus={optionStatus}
      onClick={onClick}
      variant='home'
    >
      <TeamBlock
        isBracketEnabled={isBracketEnabled}
        match={match}
        variant='home'
        userWrongPick={userWrongPick}
        align={align}
      />

      <ScoreBlock
        align={align}
        match={match}
        variant='home'
        optionStatus={optionStatus}
        matches={matches}
        foundSelection={foundSelection}
      />
    </TeamWrapper>
  );
};
