import { useEffect, useRef } from 'react';

import { ConferenceAlignEnum } from '@/enums/conferenceAlign.enum';

import analytics from '@/hooks/GoogleAnalytics/analytics.ts';
import { useBracketSettings } from '@/hooks/useBracketSettings.ts';

import { StoreConferenceType } from '@/@types/custom.types.ts';

import { CenterAlignOfBracketConference } from './center';
import { LeftAlignOfBracketConference } from './left';
import { RightAlignOfBracketConference } from './right';

export interface AlignOfBracketConferenceProps {
  conference: StoreConferenceType;
}
export const AlignOfBracketConference = ({
  conference,
}: AlignOfBracketConferenceProps) => {
  const { game_status, tournament_name } = useBracketSettings();

  const analyticsRef = useRef<boolean>(false);
  useEffect(() => {
    if (!analyticsRef.current) {
      analyticsRef.current = true;

      analytics.sendEvent({
        event: 'bracket_section_viewed',
        bracket_section: conference.name,
        tournament_name,
        game_status,
        page_name: 'bracket',
      });
    }
  }, []);

  const renderConferenceByAlign = () => {
    switch (conference?.align) {
      case ConferenceAlignEnum.center:
        return <CenterAlignOfBracketConference conference={conference} />;
      case ConferenceAlignEnum.right:
        return <RightAlignOfBracketConference conference={conference} />;
      case ConferenceAlignEnum.left:
      default:
        return <LeftAlignOfBracketConference conference={conference} />;
    }
  };
  return renderConferenceByAlign();
};
