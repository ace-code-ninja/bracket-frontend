import React from 'react';

import { AlignOfBracketConferenceProps } from '@/components/bracket/AlignOfBracketConference/index.tsx';

import { useSettings } from '@/hooks/useSettings.hook';

import { DesktopCenterAlignOfBracketConference } from './desktop';
import { MobileCenterAlignOfBracketConference } from './mobile';

export const CenterAlignOfBracketConference: React.FC<
  AlignOfBracketConferenceProps
> = ({ conference }) => {
  const { isMobile } = useSettings();

  return isMobile ? (
    <MobileCenterAlignOfBracketConference conference={conference} />
  ) : (
    <DesktopCenterAlignOfBracketConference conference={conference} />
  );
};
