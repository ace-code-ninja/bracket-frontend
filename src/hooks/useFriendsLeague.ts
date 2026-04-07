import { useFriendsLeaguesStore } from '@/store/zustand/useFriendsLeagues.store.ts';

export const useFriendsLeague = () => {
  /* This component is used to manage the state of the modals.
     Used as the layer to avoid conflicts with other state managers
  */
  const { isRemovePlayerMode, setIsRemovePlayerMode } =
    useFriendsLeaguesStore();

  return {
    isRemovePlayerMode,
    setIsRemovePlayerMode,
  };
};
