import { useGameStore } from '@/store/zustand/useGame.store.ts';

export const useModals = () => {
  /* This component is used to manage the state of the modals.
     Used as the layer to avoid conflicts with other state managers
  */
  const {
    isLoginModalOpen,
    setIsLoginModalOpen,

    isTiebreakerModalOpen,
    setIsTiebreakerModalOpen,
    isCongratsSavePicksModalOpen,
    setIsCongratsSavePicksModalOpen,
    isShareModalOpen,
    setIsShareModalOpen,

    isMakeBetModalOpen,
    setIsMakeBetModalOpen,

    isProfileRedirectModalOpen,
    setIsProfileRedirectModalOpen,
  } = useGameStore();

  return {
    isLoginModalOpen,
    setIsLoginModalOpen,

    isTiebreakerModalOpen,
    setIsTiebreakerModalOpen,
    isCongratsSavePicksModalOpen,
    setIsCongratsSavePicksModalOpen,
    isShareModalOpen,
    setIsShareModalOpen,

    isMakeBetModalOpen,
    setIsMakeBetModalOpen,

    isProfileRedirectModalOpen,
    setIsProfileRedirectModalOpen,
  };
};
