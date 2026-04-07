import { beforeEach, describe, expect, it } from 'vitest';

import { useContestStore } from '../useContest.store';

describe('useContestStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useContestStore.setState({
      gameIsLive: false,
      activeContestLeaderboardId: 0,
    });
  });

  describe('Initial state', () => {
    it('should have gameIsLive false initially', () => {
      const { gameIsLive } = useContestStore.getState();
      expect(gameIsLive).toBe(false);
    });

    it('should have activeContestLeaderboardId 0 initially', () => {
      const { activeContestLeaderboardId } = useContestStore.getState();
      expect(activeContestLeaderboardId).toBe(0);
    });

    it('should have setGameIsLive function defined', () => {
      const { setGameIsLive } = useContestStore.getState();
      expect(setGameIsLive).toBeDefined();
      expect(typeof setGameIsLive).toBe('function');
    });

    it('should have setActiveContestLeaderboardId function defined', () => {
      const { setActiveContestLeaderboardId } = useContestStore.getState();
      expect(setActiveContestLeaderboardId).toBeDefined();
      expect(typeof setActiveContestLeaderboardId).toBe('function');
    });
  });

  describe('setGameIsLive', () => {
    it('should set game is live to true', () => {
      useContestStore.getState().setGameIsLive(true);

      const { gameIsLive } = useContestStore.getState();
      expect(gameIsLive).toBe(true);
    });

    it('should set game is live to false', () => {
      useContestStore.getState().setGameIsLive(true);
      useContestStore.getState().setGameIsLive(false);

      const { gameIsLive } = useContestStore.getState();
      expect(gameIsLive).toBe(false);
    });

    it('should toggle game is live state', () => {
      useContestStore.getState().setGameIsLive(true);
      expect(useContestStore.getState().gameIsLive).toBe(true);

      useContestStore.getState().setGameIsLive(false);
      expect(useContestStore.getState().gameIsLive).toBe(false);

      useContestStore.getState().setGameIsLive(true);
      expect(useContestStore.getState().gameIsLive).toBe(true);
    });

    it('should handle multiple consecutive true calls', () => {
      useContestStore.getState().setGameIsLive(true);
      useContestStore.getState().setGameIsLive(true);

      const { gameIsLive } = useContestStore.getState();
      expect(gameIsLive).toBe(true);
    });

    it('should handle multiple consecutive false calls', () => {
      useContestStore.getState().setGameIsLive(false);
      useContestStore.getState().setGameIsLive(false);

      const { gameIsLive } = useContestStore.getState();
      expect(gameIsLive).toBe(false);
    });
  });

  describe('setActiveContestLeaderboardId', () => {
    it('should set active contest leaderboard id', () => {
      const leaderboardId = 42;

      useContestStore.getState().setActiveContestLeaderboardId(leaderboardId);

      const { activeContestLeaderboardId } = useContestStore.getState();
      expect(activeContestLeaderboardId).toBe(leaderboardId);
    });

    it('should update active contest leaderboard id', () => {
      useContestStore.getState().setActiveContestLeaderboardId(1);
      expect(useContestStore.getState().activeContestLeaderboardId).toBe(1);

      useContestStore.getState().setActiveContestLeaderboardId(2);
      expect(useContestStore.getState().activeContestLeaderboardId).toBe(2);
    });

    it('should handle zero leaderboard id', () => {
      useContestStore.getState().setActiveContestLeaderboardId(10);
      useContestStore.getState().setActiveContestLeaderboardId(0);

      const { activeContestLeaderboardId } = useContestStore.getState();
      expect(activeContestLeaderboardId).toBe(0);
    });

    it('should handle negative leaderboard id', () => {
      useContestStore.getState().setActiveContestLeaderboardId(-1);

      const { activeContestLeaderboardId } = useContestStore.getState();
      expect(activeContestLeaderboardId).toBe(-1);
    });

    it('should handle large leaderboard id', () => {
      const largeId = 999999;

      useContestStore.getState().setActiveContestLeaderboardId(largeId);

      const { activeContestLeaderboardId } = useContestStore.getState();
      expect(activeContestLeaderboardId).toBe(largeId);
    });
  });

  describe('State independence', () => {
    it('should allow independent updates of gameIsLive and leaderboardId', () => {
      useContestStore.getState().setGameIsLive(true);
      expect(useContestStore.getState().activeContestLeaderboardId).toBe(0);

      useContestStore.getState().setActiveContestLeaderboardId(42);
      expect(useContestStore.getState().gameIsLive).toBe(true);
    });

    it('should maintain gameIsLive when leaderboard id changes', () => {
      useContestStore.getState().setGameIsLive(true);

      useContestStore.getState().setActiveContestLeaderboardId(1);
      useContestStore.getState().setActiveContestLeaderboardId(2);

      expect(useContestStore.getState().gameIsLive).toBe(true);
    });

    it('should maintain leaderboard id when gameIsLive changes', () => {
      useContestStore.getState().setActiveContestLeaderboardId(100);

      useContestStore.getState().setGameIsLive(true);
      useContestStore.getState().setGameIsLive(false);

      expect(useContestStore.getState().activeContestLeaderboardId).toBe(100);
    });
  });

  describe('Store subscription', () => {
    it('should notify subscribers on gameIsLive change', () => {
      let notificationCount = 0;

      const unsubscribe = useContestStore.subscribe(() => {
        notificationCount++;
      });

      useContestStore.getState().setGameIsLive(true);
      expect(notificationCount).toBe(1);

      unsubscribe();
    });

    it('should notify subscribers on leaderboard id change', () => {
      let notificationCount = 0;

      const unsubscribe = useContestStore.subscribe(() => {
        notificationCount++;
      });

      useContestStore.getState().setActiveContestLeaderboardId(42);
      expect(notificationCount).toBe(1);

      unsubscribe();
    });

    it('should notify for each state change', () => {
      let notificationCount = 0;

      const unsubscribe = useContestStore.subscribe(() => {
        notificationCount++;
      });

      useContestStore.getState().setGameIsLive(true);
      useContestStore.getState().setActiveContestLeaderboardId(1);
      useContestStore.getState().setGameIsLive(false);

      expect(notificationCount).toBe(3);

      unsubscribe();
    });

    it('should stop notifying after unsubscribe', () => {
      let notificationCount = 0;

      const unsubscribe = useContestStore.subscribe(() => {
        notificationCount++;
      });

      useContestStore.getState().setGameIsLive(true);
      expect(notificationCount).toBe(1);

      unsubscribe();

      useContestStore.getState().setGameIsLive(false);
      expect(notificationCount).toBe(1);
    });
  });

  describe('Complex scenarios', () => {
    it('should handle game lifecycle', () => {
      // Game starts
      useContestStore.getState().setGameIsLive(true);
      useContestStore.getState().setActiveContestLeaderboardId(1);

      expect(useContestStore.getState().gameIsLive).toBe(true);
      expect(useContestStore.getState().activeContestLeaderboardId).toBe(1);

      // Game ends
      useContestStore.getState().setGameIsLive(false);

      expect(useContestStore.getState().gameIsLive).toBe(false);
      expect(useContestStore.getState().activeContestLeaderboardId).toBe(1);
    });

    it('should handle switching between contests', () => {
      useContestStore.getState().setActiveContestLeaderboardId(1);
      useContestStore.getState().setGameIsLive(true);

      useContestStore.getState().setActiveContestLeaderboardId(2);

      const state = useContestStore.getState();
      expect(state.activeContestLeaderboardId).toBe(2);
      expect(state.gameIsLive).toBe(true);
    });

    it('should maintain state consistency across operations', () => {
      useContestStore.getState().setGameIsLive(true);
      useContestStore.getState().setActiveContestLeaderboardId(10);

      const state1 = useContestStore.getState();
      expect(state1.gameIsLive).toBe(true);
      expect(state1.activeContestLeaderboardId).toBe(10);

      useContestStore.getState().setGameIsLive(false);

      const state2 = useContestStore.getState();
      expect(state2.gameIsLive).toBe(false);
      expect(state2.activeContestLeaderboardId).toBe(10);
    });
  });
});
