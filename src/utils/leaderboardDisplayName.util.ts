import { LeaderboardItemData } from '@/@types/api.types';

export function formatLeaderboardDisplayName(
  item: LeaderboardItemData,
  useRealNames: boolean
): string {
  if (!useRealNames) {
    return item.username;
  }

  const firstName = item.firstName ?? '';
  const lastName = item.lastName ?? '';

  if (!firstName) {
    return item.username;
  }

  const lastInitial = lastName ? `${lastName[0]}.` : '';
  return lastInitial ? `${firstName} ${lastInitial}` : firstName;
}
