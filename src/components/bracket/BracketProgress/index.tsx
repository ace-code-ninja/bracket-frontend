import { useMemo } from 'react';

import { CircleCheckIcon } from 'lucide-react';

import analytics from '@/hooks/GoogleAnalytics/analytics.ts';
import { useBracketSettings } from '@/hooks/useBracketSettings.ts';
import { useModals } from '@/hooks/useModals.ts';
import { useSettings } from '@/hooks/useSettings.hook';
import { useTranslateData } from '@/hooks/useTranslateData.hook';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';
import { useGameStore } from '@/store/zustand/useGame.store.ts';

import {
  calcBracketProgress,
  foundFinalConference,
  isBracketCompleted,
  isConferenceCompleted,
  isSelectionsHaveNotBeenChanged,
  nextUncompletedConference,
} from '@/utils/bracket.util';

import { DesktopBracketProgress } from './desktop/index.tsx';
import { MobileBracketProgress } from './mobile/index.tsx';

export const BracketProgress = () => {
  const { isMobile } = useSettings();
  const translate = useTranslateData();
  const {
    selections,
    matches,
    selectedConferenceId,
    conferences,
    setSelectedConferenceId,
    tabIndex,
    setTabIndex,
    initialSelections,
    tiebreakerValue,
    isBracketEnabled,
  } = useMatchesStore();
  const { selectedCompetition: competition } = useGameStore();

  const { bracket_section, tournament_name } = useBracketSettings();

  const { setIsTiebreakerModalOpen } = useModals();

  const bracketProgressPercent = useMemo(
    () => calcBracketProgress(matches, selections, tiebreakerValue),
    [matches, selections, tiebreakerValue]
  );

  const isAllConferencesCompleted = useMemo(
    () => isBracketCompleted({ conferences, matches, selections }),
    [conferences, matches, selections]
  );

  const isAllBracketCompleted = useMemo(
    () => isAllConferencesCompleted && !!tiebreakerValue,
    [isAllConferencesCompleted, tiebreakerValue]
  );

  const selectedConferenceName = useMemo(() => {
    const selectedConference = conferences?.find(
      (x) => x.conferenceId === selectedConferenceId
    );
    // TODO: add trans
    if (isAllBracketCompleted) return 'Bracket';
    if (selectedConference) return translate(selectedConference, 'name');
    return '';
  }, [conferences, isAllBracketCompleted, selectedConferenceId, translate]);

  const isCompleted = useMemo(
    () =>
      isConferenceCompleted({
        conferenceId: selectedConferenceId as number,
        selections,
        matches,
      }),
    [matches, selectedConferenceId, selections]
  );

  const nextConferenceToShow = useMemo(
    () => nextUncompletedConference({ conferences, matches, selections }),
    [conferences, matches, selections]
  );

  const isSelectionsNotDirty = useMemo(
    () => isSelectionsHaveNotBeenChanged(selections, initialSelections),
    [initialSelections, selections]
  );

  const finalConference = useMemo(
    () => foundFinalConference(conferences),
    [conferences]
  );

  const isFinalConferenceSelected = useMemo(
    () => selectedConferenceId === finalConference?.conferenceId,
    [finalConference?.conferenceId, selectedConferenceId]
  );

  const finalConferenceIdx = useMemo(
    () =>
      conferences.findIndex(
        (x) => x.conferenceId === finalConference?.conferenceId
      ),
    [conferences, finalConference?.conferenceId]
  );

  const onContinueClick = async () => {
    if (isAllConferencesCompleted) {
      analytics.sendEvent({
        event: 'bracket_section_completed',
        bracket_section,
        tournament_name,
        page_name: 'bracket',
      });

      if (isMobile) {
        // Open tiebreaker modal on mobile view
        setIsTiebreakerModalOpen(true);
        return;
      }

      if (!isMobile && finalConference && finalConferenceIdx >= 0) {
        setTabIndex({
          competition,
          data: finalConferenceIdx,
        });
        setSelectedConferenceId({
          competition,
          data: finalConference?.conferenceId,
        });
        return;
      }
    }

    const foundIdx = conferences?.findIndex(
      (x) => x.conferenceId === nextConferenceToShow?.conferenceId
    );
    setTabIndex({ competition, data: foundIdx >= 0 ? foundIdx : tabIndex });
    if (nextConferenceToShow) {
      setSelectedConferenceId({
        competition,
        data: nextConferenceToShow?.conferenceId,
      });
    }
  };

  const renderText = () => {
    if (
      initialSelections?.length &&
      !isSelectionsNotDirty &&
      isAllBracketCompleted
    ) {
      return (
        // TODO: add trans
        <p>
          You have made edits to your bracket. Select{' '}
          {isFinalConferenceSelected && !isMobile ? 'submit' : 'confirm'} once
          you’re happy.
        </p>
      );
    }
    if (isCompleted) {
      return (
        // TODO: add trans
        <>
          <CircleCheckIcon />
          <p>{selectedConferenceName} complete</p>
        </>
      );
    }
    if (!isCompleted) {
      return (
        <p>
          Pick teams you think will advance to the next round (
          {selections.length}/{matches.length})
        </p>
      );
    }
    return null;
  };

  const renderBtnText = () => {
    if (initialSelections?.length && !isSelectionsNotDirty) return 'Confirm';
    return 'Continue';
  };

  // Do not render anything if bracket is not enabled
  if (!isBracketEnabled) return null;

  return isMobile ? (
    <MobileBracketProgress
      bracketProgressPercent={bracketProgressPercent}
      initialSelections={initialSelections}
      isAllBracketCompleted={isAllBracketCompleted}
      isAllConferencesCompleted={isAllConferencesCompleted}
      isCompleted={isCompleted}
      isSelectionsNotDirty={isSelectionsNotDirty}
      onContinueClick={onContinueClick}
      renderBtnText={renderBtnText}
      renderText={renderText}
    />
  ) : (
    <DesktopBracketProgress
      bracketProgressPercent={bracketProgressPercent}
      initialSelections={initialSelections}
      isAllBracketCompleted={isAllBracketCompleted}
      isAllConferencesCompleted={isAllConferencesCompleted}
      isCompleted={isCompleted}
      isFinalConferenceSelected={isFinalConferenceSelected}
      isSelectionsNotDirty={isSelectionsNotDirty}
      onContinueClick={onContinueClick}
      renderBtnText={renderBtnText}
      renderText={renderText}
    />
  );
};
