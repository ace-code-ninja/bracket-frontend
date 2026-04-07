import { create } from 'zustand';

/* -------------------------------------------------------------------------- */
/*                                    Store                                   */
/* -------------------------------------------------------------------------- */
type ContestStore = {
  gameIsLive: boolean;
  setGameIsLive: (gameIsLive: boolean) => void;

  activeContestLeaderboardId: number;
  setActiveContestLeaderboardId: (activeContestLeaderboardId: number) => void;
};

export const useContestStore = create<ContestStore>((set) => ({
  gameIsLive: false,
  setGameIsLive: (gameIsLive: boolean) => {
    set({ gameIsLive });
  },

  activeContestLeaderboardId: 0,
  setActiveContestLeaderboardId: (activeContestLeaderboardId) => {
    set({ activeContestLeaderboardId });
  },
}));
