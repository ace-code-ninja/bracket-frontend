import { useGetSelectionsQuery } from '../api/user-selections/getSelections';
import { useBracketSettings } from './useBracketSettings';

export const useSelections = (matchId?: string) => {
  const { bracketId } = useBracketSettings();
  const { data } = useGetSelectionsQuery({
    competition: bracketId,
  });

  const selections = data?.userSelections?.[0].selectionMatches || [];

  const selectedWinnerId = selections.find(
    (selection) => selection.matchId === matchId
  )?.winnerTeamId;

  return { selectedWinnerId };
};
