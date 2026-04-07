import { MatchType } from '@/@types/api.types';

/**
 * Pure function to find selected team data
 * First checks if team is in current match, then searches all matches recursively
 */
export function findSelectedTeam(
  userWinnerId: string,
  currentMatch: MatchType,
  allMatches: MatchType[] = []
): SelectedTeamType | null {
  // Check if selected team is in current match
  const isHomeTeamSelected =
    userWinnerId === currentMatch?.realHomeTeam?.teamId;
  const isAwayTeamSelected =
    userWinnerId === currentMatch?.realAwayTeam?.teamId;

  if (isHomeTeamSelected && currentMatch?.realHomeTeam) {
    return {
      teamId: currentMatch.realHomeTeam.teamId,
      teamName: currentMatch.realHomeTeam.teamName,
      teamLogo: currentMatch.realHomeTeam.teamLogo,
      teamRank: currentMatch.realHomeTeam.teamRank,
    };
  }

  if (isAwayTeamSelected && currentMatch.realAwayTeam) {
    return {
      teamId: currentMatch.realAwayTeam.teamId,
      teamName: currentMatch.realAwayTeam.teamName,
      teamLogo: currentMatch.realAwayTeam.teamLogo,
      teamRank: currentMatch.realAwayTeam.teamRank,
    };
  }

  // Team not found in current match - search in all matches
  const teamMatch = allMatches.find(
    (m) =>
      m.realHomeTeam?.teamId === userWinnerId ||
      m.realAwayTeam?.teamId === userWinnerId
  );

  if (!teamMatch) {
    return null;
  }

  const isAway = teamMatch.realAwayTeam?.teamId === userWinnerId;
  const teamData = isAway ? teamMatch.realAwayTeam : teamMatch.realHomeTeam;

  if (!teamData) {
    return null;
  }

  return {
    teamId: teamData.teamId,
    teamName: teamData.teamName,
    teamLogo: teamData.teamLogo,
    teamRank: teamData.teamRank,
  };
}
