import { describe, expect, it } from 'vitest';

import { setupStore, type RootState } from '../index';

describe('Redux Store', () => {
  describe('setupStore', () => {
    it('should create a store instance', () => {
      const store = setupStore();

      expect(store).toBeDefined();
      expect(store.getState).toBeDefined();
      expect(store.dispatch).toBeDefined();
      expect(store.subscribe).toBeDefined();
    });

    it('should have matches reducer in the state', () => {
      const store = setupStore();
      const state = store.getState();

      expect(state).toHaveProperty('matches');
    });

    it('should initialize with empty matches state', () => {
      const store = setupStore();
      const state = store.getState();

      expect(state.matches).toEqual({});
    });

    it('should allow dispatching actions', () => {
      const store = setupStore();

      expect(() => {
        store.dispatch({
          type: 'matches/SET_TAB_INDEX',
          payload: { competition: 'test-bracket', data: 1 },
        });
      }).not.toThrow();
    });

    it('should update state when actions are dispatched', () => {
      const store = setupStore();

      store.dispatch({
        type: 'matches/SET_TAB_INDEX',
        payload: { competition: 'test-bracket', data: 2 },
      });

      const state = store.getState();
      expect(state.matches['test-bracket']?.tabIndex).toBe(2);
    });
  });

  describe('RootState type', () => {
    it('should have correct structure', () => {
      const store = setupStore();
      const state: RootState = store.getState();

      expect(state).toHaveProperty('matches');
    });
  });

  describe('Store persistence', () => {
    it('should maintain state across multiple dispatches', () => {
      const store = setupStore();

      store.dispatch({
        type: 'matches/SET_TAB_INDEX',
        payload: { competition: 'bracket-1', data: 1 },
      });

      store.dispatch({
        type: 'matches/SET_TIEBREAKER_VALUE',
        payload: { competition: 'bracket-1', data: 50 },
      });

      const state = store.getState();
      expect(state.matches['bracket-1']?.tabIndex).toBe(1);
      expect(state.matches['bracket-1']?.tiebreakerValue).toBe(50);
    });

    it('should handle multiple bracket states independently', () => {
      const store = setupStore();

      store.dispatch({
        type: 'matches/SET_TAB_INDEX',
        payload: { competition: 'bracket-1', data: 1 },
      });

      store.dispatch({
        type: 'matches/SET_TAB_INDEX',
        payload: { competition: 'bracket-2', data: 2 },
      });

      const state = store.getState();
      expect(state.matches['bracket-1']?.tabIndex).toBe(1);
      expect(state.matches['bracket-2']?.tabIndex).toBe(2);
    });
  });

  describe('Store subscription', () => {
    it('should notify subscribers when state changes', () => {
      const store = setupStore();
      let notificationCount = 0;

      const unsubscribe = store.subscribe(() => {
        notificationCount++;
      });

      store.dispatch({
        type: 'matches/SET_TAB_INDEX',
        payload: { competition: 'test-bracket', data: 1 },
      });

      expect(notificationCount).toBe(1);

      unsubscribe();
    });

    it('should stop notifying after unsubscribe', () => {
      const store = setupStore();
      let notificationCount = 0;

      const unsubscribe = store.subscribe(() => {
        notificationCount++;
      });

      store.dispatch({
        type: 'matches/SET_TAB_INDEX',
        payload: { competition: 'test-bracket', data: 1 },
      });

      unsubscribe();

      store.dispatch({
        type: 'matches/SET_TAB_INDEX',
        payload: { competition: 'test-bracket', data: 2 },
      });

      expect(notificationCount).toBe(1);
    });
  });
});
