import { beforeEach, describe, expect, it } from 'vitest';

import { useFriendsLeaguesStore } from '../useFriendsLeagues.store';

describe('useFriendsLeaguesStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useFriendsLeaguesStore.setState({
      isRemovePlayerMode: false,
    });
  });

  describe('Initial state', () => {
    it('should have isRemovePlayerMode false initially', () => {
      const { isRemovePlayerMode } = useFriendsLeaguesStore.getState();
      expect(isRemovePlayerMode).toBe(false);
    });

    it('should have setIsRemovePlayerMode function defined', () => {
      const { setIsRemovePlayerMode } = useFriendsLeaguesStore.getState();
      expect(setIsRemovePlayerMode).toBeDefined();
      expect(typeof setIsRemovePlayerMode).toBe('function');
    });
  });

  describe('setIsRemovePlayerMode', () => {
    it('should enable remove player mode', () => {
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);

      const { isRemovePlayerMode } = useFriendsLeaguesStore.getState();
      expect(isRemovePlayerMode).toBe(true);
    });

    it('should disable remove player mode', () => {
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(false);

      const { isRemovePlayerMode } = useFriendsLeaguesStore.getState();
      expect(isRemovePlayerMode).toBe(false);
    });

    it('should toggle remove player mode', () => {
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);
      expect(useFriendsLeaguesStore.getState().isRemovePlayerMode).toBe(true);

      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(false);
      expect(useFriendsLeaguesStore.getState().isRemovePlayerMode).toBe(false);

      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);
      expect(useFriendsLeaguesStore.getState().isRemovePlayerMode).toBe(true);
    });

    it('should handle multiple consecutive true calls', () => {
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);

      const { isRemovePlayerMode } = useFriendsLeaguesStore.getState();
      expect(isRemovePlayerMode).toBe(true);
    });

    it('should handle multiple consecutive false calls', () => {
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(false);
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(false);
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(false);

      const { isRemovePlayerMode } = useFriendsLeaguesStore.getState();
      expect(isRemovePlayerMode).toBe(false);
    });
  });

  describe('Store subscription', () => {
    it('should notify subscribers when mode changes', () => {
      let notificationCount = 0;

      const unsubscribe = useFriendsLeaguesStore.subscribe(() => {
        notificationCount++;
      });

      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);
      expect(notificationCount).toBe(1);

      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(false);
      expect(notificationCount).toBe(2);

      unsubscribe();
    });

    it('should notify on each state change', () => {
      let notificationCount = 0;

      const unsubscribe = useFriendsLeaguesStore.subscribe(() => {
        notificationCount++;
      });

      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(false);
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);

      expect(notificationCount).toBe(3);

      unsubscribe();
    });

    it('should stop notifying after unsubscribe', () => {
      let notificationCount = 0;

      const unsubscribe = useFriendsLeaguesStore.subscribe(() => {
        notificationCount++;
      });

      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);
      expect(notificationCount).toBe(1);

      unsubscribe();

      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(false);
      expect(notificationCount).toBe(1);
    });

    it('should support multiple subscribers', () => {
      let count1 = 0;
      let count2 = 0;

      const unsubscribe1 = useFriendsLeaguesStore.subscribe(() => {
        count1++;
      });

      const unsubscribe2 = useFriendsLeaguesStore.subscribe(() => {
        count2++;
      });

      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);

      expect(count1).toBe(1);
      expect(count2).toBe(1);

      unsubscribe1();
      unsubscribe2();
    });
  });

  describe('Use cases', () => {
    it('should handle entering and exiting remove player mode', () => {
      // Enter remove player mode
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);
      expect(useFriendsLeaguesStore.getState().isRemovePlayerMode).toBe(true);

      // Exit remove player mode
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(false);
      expect(useFriendsLeaguesStore.getState().isRemovePlayerMode).toBe(false);
    });

    it('should maintain state consistency', () => {
      const initialState = useFriendsLeaguesStore.getState().isRemovePlayerMode;
      expect(initialState).toBe(false);

      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(true);
      useFriendsLeaguesStore.getState().setIsRemovePlayerMode(false);

      expect(useFriendsLeaguesStore.getState().isRemovePlayerMode).toBe(
        initialState
      );
    });
  });
});
