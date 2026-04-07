import { env } from '@/config/env';

import { useCommonBracketSettings } from './useCommonBracketSettings';

const BACKGROUND_IMAGES = {
  preSelections: {
    mobile: `${env.ASSETS_STORAGE_URL}/hero-section/preSelections-mobile.webp`,
    desktop: `${env.ASSETS_STORAGE_URL}/hero-section/preSelections-desktop.webp`,
  },
  selectionsOpened: {
    mobile: `${env.ASSETS_STORAGE_URL}/hero-section/selectionsOpened-mobile.webp`,
    desktop: `${env.ASSETS_STORAGE_URL}/hero-section/selectionsOpened-desktop.webp`,
  },
  postSelections: {
    mobile: `${env.ASSETS_STORAGE_URL}/hero-section/postSelections-mobile.webp`,
    desktop: `${env.ASSETS_STORAGE_URL}/hero-section/postSelections-desktop.webp`,
  },
} as const;

type GamePhase = keyof typeof BACKGROUND_IMAGES;

export const useHeroSection = () => {
  const { isBracketsOpened, hasTheDeadlinePassed, isGameAwaitingStart } =
    useCommonBracketSettings();

  // Determine game phase with fallback to preSelections
  const gamePhase: GamePhase = isGameAwaitingStart
    ? 'preSelections'
    : hasTheDeadlinePassed
      ? 'postSelections'
      : isBracketsOpened
        ? 'selectionsOpened'
        : 'preSelections'; // fallback

  const backgrounds = BACKGROUND_IMAGES[gamePhase];

  return {
    mobileBackground: backgrounds.mobile,
    desktopBackground: backgrounds.desktop,
    gamePhase,
  };
};
