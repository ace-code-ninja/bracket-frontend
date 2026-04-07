import { create } from 'zustand';

interface GameStore {
  isLoginModalOpen: boolean;
  setIsLoginModalOpen: (isLoginModalOpen: boolean) => void;

  isTiebreakerModalOpen: boolean;
  setIsTiebreakerModalOpen: (isTiebreakerModalOpen: boolean) => void;

  isMakeBetModalOpen: boolean;
  setIsMakeBetModalOpen: (isMakeBetModalOpen: boolean) => void;

  isCongratsSavePicksModalOpen: boolean;
  setIsCongratsSavePicksModalOpen: (
    isCongratsSavePicksModalOpen: boolean
  ) => void;

  isShareModalOpen: boolean;
  setIsShareModalOpen: (isShareModalOpen: boolean) => void;

  isProfileRedirectModalOpen: boolean;
  setIsProfileRedirectModalOpen: (isProfileRedirectModalOpen: boolean) => void;

  isBracketsOpened: boolean;
  setIsBracketsOpened: (isBracketsOpened: boolean) => void;

  hasUserJoinedOrCreatedLeague: boolean;
  setHasUserJoinedOrCreatedLeague: (
    hasUserJoinedOrCreatedLeague: boolean
  ) => void;

  selectedCompetition: string; // bracketId
  setSelectedCompetition: (selectedCompetition: string) => void;
}

export const useGameStore = create<GameStore>((set) => ({
  // Login Modal
  isLoginModalOpen: false,
  setIsLoginModalOpen: (isLoginModalOpen: boolean) => set({ isLoginModalOpen }),

  // Tiebreaker Modal
  isTiebreakerModalOpen: false,
  setIsTiebreakerModalOpen: (isTiebreakerModalOpen: boolean) =>
    set({ isTiebreakerModalOpen }),

  isMakeBetModalOpen: false,
  setIsMakeBetModalOpen: (isMakeBetModalOpen: boolean) =>
    set({ isMakeBetModalOpen }),

  isCongratsSavePicksModalOpen: false,
  setIsCongratsSavePicksModalOpen: (isCongratsSavePicksModalOpen: boolean) =>
    set({ isCongratsSavePicksModalOpen }),

  isShareModalOpen: false,
  setIsShareModalOpen: (isShareModalOpen: boolean) => set({ isShareModalOpen }),

  isProfileRedirectModalOpen: false,
  setIsProfileRedirectModalOpen: (isProfileRedirectModalOpen: boolean) =>
    set({ isProfileRedirectModalOpen }),

  isBracketsOpened: false,
  setIsBracketsOpened: (isBracketsOpened: boolean) => set({ isBracketsOpened }),

  hasUserJoinedOrCreatedLeague: false,
  setHasUserJoinedOrCreatedLeague: (hasUserJoinedOrCreatedLeague: boolean) =>
    set({ hasUserJoinedOrCreatedLeague }),
  // Uses for navigation on bracket and leaderboard pages
  selectedCompetition: '',
  setSelectedCompetition: (selectedCompetition: string) =>
    set({ selectedCompetition }),
}));
