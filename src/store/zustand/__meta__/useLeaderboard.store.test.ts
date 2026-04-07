import { beforeEach, describe, expect, it } from 'vitest';

import { useLeaderboardStore } from '../useLeaderboard.store';

describe('useLeaderboardStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useLeaderboardStore.setState({
      selectedUserId: null,
      tournamentId: 0,
      contestId: 0,
    });
  });

  describe('Initial state', () => {
    it('should have null selectedUserId initially', () => {
      const { selectedUserId } = useLeaderboardStore.getState();
      expect(selectedUserId).toBeNull();
    });

    it('should have tournamentId 0 initially', () => {
      const { tournamentId } = useLeaderboardStore.getState();
      expect(tournamentId).toBe(0);
    });

    it('should have contestId 0 initially', () => {
      const { contestId } = useLeaderboardStore.getState();
      expect(contestId).toBe(0);
    });

    it('should have all setter functions defined', () => {
      const state = useLeaderboardStore.getState();
      expect(typeof state.setSelectedUserId).toBe('function');
      expect(typeof state.setTournamentId).toBe('function');
      expect(typeof state.setContestId).toBe('function');
    });
  });

  describe('setSelectedUserId', () => {
    it('should set selected user id', () => {
      const userId = 'user-123';

      useLeaderboardStore.getState().setSelectedUserId(userId);

      const { selectedUserId } = useLeaderboardStore.getState();
      expect(selectedUserId).toBe(userId);
    });

    it('should update selected user id', () => {
      useLeaderboardStore.getState().setSelectedUserId('user-1');
      expect(useLeaderboardStore.getState().selectedUserId).toBe('user-1');

      useLeaderboardStore.getState().setSelectedUserId('user-2');
      expect(useLeaderboardStore.getState().selectedUserId).toBe('user-2');
    });

    it('should set selected user id to null', () => {
      useLeaderboardStore.getState().setSelectedUserId('user-123');
      expect(useLeaderboardStore.getState().selectedUserId).not.toBeNull();

      useLeaderboardStore.getState().setSelectedUserId(null);

      const { selectedUserId } = useLeaderboardStore.getState();
      expect(selectedUserId).toBeNull();
    });

    it('should handle empty string user id', () => {
      useLeaderboardStore.getState().setSelectedUserId('');

      const { selectedUserId } = useLeaderboardStore.getState();
      expect(selectedUserId).toBe('');
    });

    it('should handle numeric string user id', () => {
      useLeaderboardStore.getState().setSelectedUserId('12345');

      const { selectedUserId } = useLeaderboardStore.getState();
      expect(selectedUserId).toBe('12345');
    });
  });

  describe('setTournamentId', () => {
    it('should set tournament id', () => {
      const tournamentId = 42;

      useLeaderboardStore.getState().setTournamentId(tournamentId);

      const { tournamentId: storedId } = useLeaderboardStore.getState();
      expect(storedId).toBe(tournamentId);
    });

    it('should update tournament id', () => {
      useLeaderboardStore.getState().setTournamentId(1);
      expect(useLeaderboardStore.getState().tournamentId).toBe(1);

      useLeaderboardStore.getState().setTournamentId(2);
      expect(useLeaderboardStore.getState().tournamentId).toBe(2);
    });

    it('should handle zero tournament id', () => {
      useLeaderboardStore.getState().setTournamentId(10);
      useLeaderboardStore.getState().setTournamentId(0);

      const { tournamentId } = useLeaderboardStore.getState();
      expect(tournamentId).toBe(0);
    });

    it('should handle negative tournament id', () => {
      useLeaderboardStore.getState().setTournamentId(-1);

      const { tournamentId } = useLeaderboardStore.getState();
      expect(tournamentId).toBe(-1);
    });

    it('should handle large tournament id', () => {
      const largeId = 999999;

      useLeaderboardStore.getState().setTournamentId(largeId);

      const { tournamentId } = useLeaderboardStore.getState();
      expect(tournamentId).toBe(largeId);
    });
  });

  describe('setContestId', () => {
    it('should set contest id', () => {
      const contestId = 100;

      useLeaderboardStore.getState().setContestId(contestId);

      const { contestId: storedId } = useLeaderboardStore.getState();
      expect(storedId).toBe(contestId);
    });

    it('should update contest id', () => {
      useLeaderboardStore.getState().setContestId(5);
      expect(useLeaderboardStore.getState().contestId).toBe(5);

      useLeaderboardStore.getState().setContestId(10);
      expect(useLeaderboardStore.getState().contestId).toBe(10);
    });

    it('should handle zero contest id', () => {
      useLeaderboardStore.getState().setContestId(20);
      useLeaderboardStore.getState().setContestId(0);

      const { contestId } = useLeaderboardStore.getState();
      expect(contestId).toBe(0);
    });

    it('should handle negative contest id', () => {
      useLeaderboardStore.getState().setContestId(-5);

      const { contestId } = useLeaderboardStore.getState();
      expect(contestId).toBe(-5);
    });
  });

  describe('State independence', () => {
    it('should allow independent updates of all properties', () => {
      useLeaderboardStore.getState().setSelectedUserId('user-123');
      expect(useLeaderboardStore.getState().tournamentId).toBe(0);
      expect(useLeaderboardStore.getState().contestId).toBe(0);

      useLeaderboardStore.getState().setTournamentId(42);
      expect(useLeaderboardStore.getState().selectedUserId).toBe('user-123');
      expect(useLeaderboardStore.getState().contestId).toBe(0);

      useLeaderboardStore.getState().setContestId(100);
      expect(useLeaderboardStore.getState().selectedUserId).toBe('user-123');
      expect(useLeaderboardStore.getState().tournamentId).toBe(42);
    });

    it('should maintain all state when updating one property', () => {
      useLeaderboardStore.getState().setSelectedUserId('user-456');
      useLeaderboardStore.getState().setTournamentId(10);
      useLeaderboardStore.getState().setContestId(20);

      useLeaderboardStore.getState().setSelectedUserId('user-789');

      const state = useLeaderboardStore.getState();
      expect(state.selectedUserId).toBe('user-789');
      expect(state.tournamentId).toBe(10);
      expect(state.contestId).toBe(20);
    });
  });

  describe('Store subscription', () => {
    it('should notify subscribers on selectedUserId change', () => {
      let notificationCount = 0;

      const unsubscribe = useLeaderboardStore.subscribe(() => {
        notificationCount++;
      });

      useLeaderboardStore.getState().setSelectedUserId('user-123');
      expect(notificationCount).toBe(1);

      unsubscribe();
    });

    it('should notify subscribers on tournamentId change', () => {
      let notificationCount = 0;

      const unsubscribe = useLeaderboardStore.subscribe(() => {
        notificationCount++;
      });

      useLeaderboardStore.getState().setTournamentId(42);
      expect(notificationCount).toBe(1);

      unsubscribe();
    });

    it('should notify subscribers on contestId change', () => {
      let notificationCount = 0;

      const unsubscribe = useLeaderboardStore.subscribe(() => {
        notificationCount++;
      });

      useLeaderboardStore.getState().setContestId(100);
      expect(notificationCount).toBe(1);

      unsubscribe();
    });

    it('should notify for each state change', () => {
      let notificationCount = 0;

      const unsubscribe = useLeaderboardStore.subscribe(() => {
        notificationCount++;
      });

      useLeaderboardStore.getState().setSelectedUserId('user-1');
      useLeaderboardStore.getState().setTournamentId(1);
      useLeaderboardStore.getState().setContestId(1);

      expect(notificationCount).toBe(3);

      unsubscribe();
    });

    it('should stop notifying after unsubscribe', () => {
      let notificationCount = 0;

      const unsubscribe = useLeaderboardStore.subscribe(() => {
        notificationCount++;
      });

      useLeaderboardStore.getState().setSelectedUserId('user-1');
      expect(notificationCount).toBe(1);

      unsubscribe();

      useLeaderboardStore.getState().setSelectedUserId('user-2');
      expect(notificationCount).toBe(1);
    });
  });

  describe('Complex scenarios', () => {
    it('should handle complete workflow', () => {
      // Set tournament
      useLeaderboardStore.getState().setTournamentId(1);
      expect(useLeaderboardStore.getState().tournamentId).toBe(1);

      // Set contest
      useLeaderboardStore.getState().setContestId(10);
      expect(useLeaderboardStore.getState().contestId).toBe(10);

      // Select user
      useLeaderboardStore.getState().setSelectedUserId('user-123');
      expect(useLeaderboardStore.getState().selectedUserId).toBe('user-123');

      // Deselect user
      useLeaderboardStore.getState().setSelectedUserId(null);
      expect(useLeaderboardStore.getState().selectedUserId).toBeNull();

      // Tournament and contest should remain unchanged
      expect(useLeaderboardStore.getState().tournamentId).toBe(1);
      expect(useLeaderboardStore.getState().contestId).toBe(10);
    });

    it('should handle switching between users', () => {
      useLeaderboardStore.getState().setSelectedUserId('user-1');
      useLeaderboardStore.getState().setSelectedUserId('user-2');
      useLeaderboardStore.getState().setSelectedUserId('user-3');

      expect(useLeaderboardStore.getState().selectedUserId).toBe('user-3');
    });

    it('should handle switching between tournaments and contests', () => {
      useLeaderboardStore.getState().setTournamentId(1);
      useLeaderboardStore.getState().setContestId(10);

      useLeaderboardStore.getState().setTournamentId(2);
      useLeaderboardStore.getState().setContestId(20);

      const state = useLeaderboardStore.getState();
      expect(state.tournamentId).toBe(2);
      expect(state.contestId).toBe(20);
    });
  });
});
