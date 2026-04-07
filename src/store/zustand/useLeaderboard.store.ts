import { create } from 'zustand';

type LeaderboardStore = {
  selectedUserId: string | null;
  setSelectedUserId: (userId: string | null) => void;

  tournamentId: number;
  setTournamentId: (tournamentId: number) => void;

  contestId: number;
  setContestId: (pickemId: number) => void;
};

export const useLeaderboardStore = create<LeaderboardStore>()((set) => ({
  selectedUserId: null,
  setSelectedUserId: (userId) => set({ selectedUserId: userId }),

  tournamentId: 0,
  setTournamentId: (tournamentId) => set({ tournamentId: tournamentId }),

  contestId: 0,
  setContestId: (contestId) => set({ contestId }),
}));
