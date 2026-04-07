import { create } from 'zustand';

interface FriendsLeaguesStore {
  isRemovePlayerMode: boolean;
  setIsRemovePlayerMode: (isRemovePlayerMode: boolean) => void;
}

export const useFriendsLeaguesStore = create<FriendsLeaguesStore>((set) => ({
  isRemovePlayerMode: false,
  setIsRemovePlayerMode: (isRemovePlayerMode) => set({ isRemovePlayerMode }),
}));
