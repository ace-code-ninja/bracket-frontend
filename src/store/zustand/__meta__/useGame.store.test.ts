import { beforeEach, describe, expect, it } from 'vitest';

import { useGameStore } from '../useGame.store';

describe('useGameStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useGameStore.setState({
      isLoginModalOpen: false,
      isTiebreakerModalOpen: false,
      isMakeBetModalOpen: false,
      isCongratsSavePicksModalOpen: false,
      isShareModalOpen: false,
      isProfileRedirectModalOpen: false,
      isBracketsOpened: false,
      hasUserJoinedOrCreatedLeague: false,
      selectedCompetition: '',
    });
  });

  describe('Initial state', () => {
    it('should have all modals closed initially', () => {
      const state = useGameStore.getState();
      expect(state.isLoginModalOpen).toBe(false);
      expect(state.isTiebreakerModalOpen).toBe(false);
      expect(state.isMakeBetModalOpen).toBe(false);
      expect(state.isCongratsSavePicksModalOpen).toBe(false);
      expect(state.isShareModalOpen).toBe(false);
      expect(state.isProfileRedirectModalOpen).toBe(false);
    });

    it('should have isBracketsOpened false initially', () => {
      const { isBracketsOpened } = useGameStore.getState();
      expect(isBracketsOpened).toBe(false);
    });

    it('should have hasUserJoinedOrCreatedLeague false initially', () => {
      const { hasUserJoinedOrCreatedLeague } = useGameStore.getState();
      expect(hasUserJoinedOrCreatedLeague).toBe(false);
    });

    it('should have empty selectedCompetition initially', () => {
      const { selectedCompetition } = useGameStore.getState();
      expect(selectedCompetition).toBe('');
    });

    it('should have all setter functions defined', () => {
      const state = useGameStore.getState();
      expect(typeof state.setIsLoginModalOpen).toBe('function');
      expect(typeof state.setIsTiebreakerModalOpen).toBe('function');
      expect(typeof state.setIsMakeBetModalOpen).toBe('function');
      expect(typeof state.setIsCongratsSavePicksModalOpen).toBe('function');
      expect(typeof state.setIsShareModalOpen).toBe('function');
      expect(typeof state.setIsProfileRedirectModalOpen).toBe('function');
      expect(typeof state.setIsBracketsOpened).toBe('function');
      expect(typeof state.setHasUserJoinedOrCreatedLeague).toBe('function');
      expect(typeof state.setSelectedCompetition).toBe('function');
    });
  });

  describe('Login Modal', () => {
    it('should open login modal', () => {
      useGameStore.getState().setIsLoginModalOpen(true);

      const { isLoginModalOpen } = useGameStore.getState();
      expect(isLoginModalOpen).toBe(true);
    });

    it('should close login modal', () => {
      useGameStore.getState().setIsLoginModalOpen(true);
      useGameStore.getState().setIsLoginModalOpen(false);

      const { isLoginModalOpen } = useGameStore.getState();
      expect(isLoginModalOpen).toBe(false);
    });

    it('should toggle login modal', () => {
      useGameStore.getState().setIsLoginModalOpen(true);
      expect(useGameStore.getState().isLoginModalOpen).toBe(true);

      useGameStore.getState().setIsLoginModalOpen(false);
      expect(useGameStore.getState().isLoginModalOpen).toBe(false);
    });
  });

  describe('Tiebreaker Modal', () => {
    it('should open tiebreaker modal', () => {
      useGameStore.getState().setIsTiebreakerModalOpen(true);

      const { isTiebreakerModalOpen } = useGameStore.getState();
      expect(isTiebreakerModalOpen).toBe(true);
    });

    it('should close tiebreaker modal', () => {
      useGameStore.getState().setIsTiebreakerModalOpen(true);
      useGameStore.getState().setIsTiebreakerModalOpen(false);

      const { isTiebreakerModalOpen } = useGameStore.getState();
      expect(isTiebreakerModalOpen).toBe(false);
    });
  });

  describe('Make Bet Modal', () => {
    it('should open make bet modal', () => {
      useGameStore.getState().setIsMakeBetModalOpen(true);

      const { isMakeBetModalOpen } = useGameStore.getState();
      expect(isMakeBetModalOpen).toBe(true);
    });

    it('should close make bet modal', () => {
      useGameStore.getState().setIsMakeBetModalOpen(true);
      useGameStore.getState().setIsMakeBetModalOpen(false);

      const { isMakeBetModalOpen } = useGameStore.getState();
      expect(isMakeBetModalOpen).toBe(false);
    });
  });

  describe('Congrats Save Picks Modal', () => {
    it('should open congrats save picks modal', () => {
      useGameStore.getState().setIsCongratsSavePicksModalOpen(true);

      const { isCongratsSavePicksModalOpen } = useGameStore.getState();
      expect(isCongratsSavePicksModalOpen).toBe(true);
    });

    it('should close congrats save picks modal', () => {
      useGameStore.getState().setIsCongratsSavePicksModalOpen(true);
      useGameStore.getState().setIsCongratsSavePicksModalOpen(false);

      const { isCongratsSavePicksModalOpen } = useGameStore.getState();
      expect(isCongratsSavePicksModalOpen).toBe(false);
    });
  });

  describe('Share Modal', () => {
    it('should open share modal', () => {
      useGameStore.getState().setIsShareModalOpen(true);

      const { isShareModalOpen } = useGameStore.getState();
      expect(isShareModalOpen).toBe(true);
    });

    it('should close share modal', () => {
      useGameStore.getState().setIsShareModalOpen(true);
      useGameStore.getState().setIsShareModalOpen(false);

      const { isShareModalOpen } = useGameStore.getState();
      expect(isShareModalOpen).toBe(false);
    });
  });

  describe('Profile Redirect Modal', () => {
    it('should open profile redirect modal', () => {
      useGameStore.getState().setIsProfileRedirectModalOpen(true);

      const { isProfileRedirectModalOpen } = useGameStore.getState();
      expect(isProfileRedirectModalOpen).toBe(true);
    });

    it('should close profile redirect modal', () => {
      useGameStore.getState().setIsProfileRedirectModalOpen(true);
      useGameStore.getState().setIsProfileRedirectModalOpen(false);

      const { isProfileRedirectModalOpen } = useGameStore.getState();
      expect(isProfileRedirectModalOpen).toBe(false);
    });

    it('should toggle profile redirect modal', () => {
      useGameStore.getState().setIsProfileRedirectModalOpen(true);
      expect(useGameStore.getState().isProfileRedirectModalOpen).toBe(true);

      useGameStore.getState().setIsProfileRedirectModalOpen(false);
      expect(useGameStore.getState().isProfileRedirectModalOpen).toBe(false);
    });
  });

  describe('Brackets Opened', () => {
    it('should set brackets opened to true', () => {
      useGameStore.getState().setIsBracketsOpened(true);

      const { isBracketsOpened } = useGameStore.getState();
      expect(isBracketsOpened).toBe(true);
    });

    it('should set brackets opened to false', () => {
      useGameStore.getState().setIsBracketsOpened(true);
      useGameStore.getState().setIsBracketsOpened(false);

      const { isBracketsOpened } = useGameStore.getState();
      expect(isBracketsOpened).toBe(false);
    });
  });

  describe('User Joined or Created League', () => {
    it('should set hasUserJoinedOrCreatedLeague to true', () => {
      useGameStore.getState().setHasUserJoinedOrCreatedLeague(true);

      const { hasUserJoinedOrCreatedLeague } = useGameStore.getState();
      expect(hasUserJoinedOrCreatedLeague).toBe(true);
    });

    it('should set hasUserJoinedOrCreatedLeague to false', () => {
      useGameStore.getState().setHasUserJoinedOrCreatedLeague(true);
      useGameStore.getState().setHasUserJoinedOrCreatedLeague(false);

      const { hasUserJoinedOrCreatedLeague } = useGameStore.getState();
      expect(hasUserJoinedOrCreatedLeague).toBe(false);
    });
  });

  describe('Selected Competition', () => {
    it('should set selected competition', () => {
      const competitionId = 'bracket-123';

      useGameStore.getState().setSelectedCompetition(competitionId);

      const { selectedCompetition } = useGameStore.getState();
      expect(selectedCompetition).toBe(competitionId);
    });

    it('should update selected competition', () => {
      useGameStore.getState().setSelectedCompetition('bracket-1');
      expect(useGameStore.getState().selectedCompetition).toBe('bracket-1');

      useGameStore.getState().setSelectedCompetition('bracket-2');
      expect(useGameStore.getState().selectedCompetition).toBe('bracket-2');
    });

    it('should handle empty string competition', () => {
      useGameStore.getState().setSelectedCompetition('bracket-1');
      useGameStore.getState().setSelectedCompetition('');

      const { selectedCompetition } = useGameStore.getState();
      expect(selectedCompetition).toBe('');
    });
  });

  describe('Multiple modals independence', () => {
    it('should allow multiple modals to be open simultaneously', () => {
      useGameStore.getState().setIsLoginModalOpen(true);
      useGameStore.getState().setIsTiebreakerModalOpen(true);
      useGameStore.getState().setIsShareModalOpen(true);

      const state = useGameStore.getState();
      expect(state.isLoginModalOpen).toBe(true);
      expect(state.isTiebreakerModalOpen).toBe(true);
      expect(state.isShareModalOpen).toBe(true);
    });

    it('should allow independent modal state changes', () => {
      useGameStore.getState().setIsLoginModalOpen(true);
      useGameStore.getState().setIsTiebreakerModalOpen(true);

      useGameStore.getState().setIsLoginModalOpen(false);

      const state = useGameStore.getState();
      expect(state.isLoginModalOpen).toBe(false);
      expect(state.isTiebreakerModalOpen).toBe(true);
    });
  });

  describe('Store subscription', () => {
    it('should notify subscribers on modal state change', () => {
      let notificationCount = 0;

      const unsubscribe = useGameStore.subscribe(() => {
        notificationCount++;
      });

      useGameStore.getState().setIsLoginModalOpen(true);
      expect(notificationCount).toBe(1);

      useGameStore.getState().setIsTiebreakerModalOpen(true);
      expect(notificationCount).toBe(2);

      unsubscribe();
    });

    it('should notify subscribers on competition change', () => {
      let notificationCount = 0;

      const unsubscribe = useGameStore.subscribe(() => {
        notificationCount++;
      });

      useGameStore.getState().setSelectedCompetition('bracket-1');
      expect(notificationCount).toBe(1);

      unsubscribe();
    });

    it('should stop notifying after unsubscribe', () => {
      let notificationCount = 0;

      const unsubscribe = useGameStore.subscribe(() => {
        notificationCount++;
      });

      useGameStore.getState().setIsLoginModalOpen(true);
      expect(notificationCount).toBe(1);

      unsubscribe();

      useGameStore.getState().setIsLoginModalOpen(false);
      expect(notificationCount).toBe(1);
    });
  });

  describe('Complex state scenarios', () => {
    it('should handle full workflow of opening and closing modals', () => {
      // Open login modal
      useGameStore.getState().setIsLoginModalOpen(true);
      expect(useGameStore.getState().isLoginModalOpen).toBe(true);

      // Close login, open tiebreaker
      useGameStore.getState().setIsLoginModalOpen(false);
      useGameStore.getState().setIsTiebreakerModalOpen(true);
      expect(useGameStore.getState().isLoginModalOpen).toBe(false);
      expect(useGameStore.getState().isTiebreakerModalOpen).toBe(true);

      // Close tiebreaker, open share
      useGameStore.getState().setIsTiebreakerModalOpen(false);
      useGameStore.getState().setIsShareModalOpen(true);
      expect(useGameStore.getState().isTiebreakerModalOpen).toBe(false);
      expect(useGameStore.getState().isShareModalOpen).toBe(true);
    });

    it('should maintain competition selection across modal changes', () => {
      useGameStore.getState().setSelectedCompetition('bracket-123');

      useGameStore.getState().setIsLoginModalOpen(true);
      useGameStore.getState().setIsTiebreakerModalOpen(true);
      useGameStore.getState().setIsLoginModalOpen(false);

      expect(useGameStore.getState().selectedCompetition).toBe('bracket-123');
    });
  });
});
