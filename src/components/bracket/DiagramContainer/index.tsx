import { useEffect, useMemo } from 'react';

import { useGetBracketQuery } from '@/api/brackets/getBracket';
import { useGetUserSelectionsByUserQuery } from '@/api/user-selections/getUserSelectionsByUser';

import { Logo } from '@/components/Logo.tsx';
import { BracketIsNotOpenYetMessage } from '@/components/errors/BracketIsNotOpenYetMessage.tsx';

import { useSettings } from '@/hooks/useSettings.hook.ts';
import { useUserSelections } from '@/hooks/useUserSelections.ts';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';
import { useGameStore } from '@/store/zustand/useGame.store.ts';

import {
  createRoundsGridByConferences,
  isPrevRoundAllSelected,
} from '@/utils/bracket.util.ts';
import { scrollToElement } from '@/utils/common.util.ts';
import { isDateAfterNow, isDateBeforeNow } from '@/utils/date.utils.ts';

import { BracketWithBanners } from '../../BracketWithBanners';
import { CongratsSavePicksModal } from '../CongratsSavePicksModal';
import { Diagram } from './Diagram';
import { NoMatchesFound } from './NoMatchesFound';

interface DiagramContainerProps {
  viewUserId?: string;
}

export const DiagramContainer = ({ viewUserId }: DiagramContainerProps) => {
  const { selectedCompetition: competition } = useGameStore();
  // const [isFavOpen, setIsFavOpen] = useState<boolean>(false);
  // const onFavClose = () => setIsFavOpen(false);

  const { isDesktop } = useSettings();

  const {
    conferences,
    setConferences,
    setSelectedConferenceId,
    setMatches,
    selectedConferenceId,
    lastFilledSlot,
    selections: storeSelections,
    initialSelections,
    fillMatchesByPredefinedSelections,
    setBracketSetting,
    setIsBracketEnabled,
    setTiebreakerValue,
    setInitialSelectionsByCompetition,
  } = useMatchesStore();

  const isViewMode = !!viewUserId;

  const {
    userSelections: ownSelections,
    isGetSelectionsFetching: isOwnSelectionsFetching,
  } = useUserSelections({ competition: isViewMode ? undefined : competition });

  const {
    data: viewUserSelectionsData,
    isFetching: isViewUserSelectionsFetching,
  } = useGetUserSelectionsByUserQuery(
    isViewMode ? viewUserId : undefined,
    competition
  );

  const userSelections = isViewMode
    ? (viewUserSelectionsData?.userSelections ?? [])
    : ownSelections;

  const isGetSelectionsFetching = isViewMode
    ? isViewUserSelectionsFetching
    : isOwnSelectionsFetching;

  const { data, isFetching } = useGetBracketQuery(competition);

  const bracketSetting = useMemo(() => data?.bracketSetting, [data]);
  const openSelectionsUtc = useMemo(
    () => bracketSetting?.openSelectionsUtc,
    [bracketSetting]
  );
  const closeSelectionsUtc = useMemo(
    () => bracketSetting?.closeSelectionsUtc,
    [bracketSetting]
  );

  useEffect(() => {
    if (data?.matches?.length) {
      setMatches({ competition, data: data?.matches });
    }
  }, [data, setMatches, competition]);

  useEffect(() => {
    if (bracketSetting) {
      setBracketSetting({ competition, data: bracketSetting });
    }
  }, [bracketSetting, setBracketSetting, competition]);

  useEffect(() => {
    if (isViewMode) {
      // Viewing another user's bracket is always read-only
      setIsBracketEnabled({ competition, isEnabled: false });
      return;
    }
    if (closeSelectionsUtc && openSelectionsUtc) {
      const isEnabled =
        isDateBeforeNow(openSelectionsUtc) &&
        isDateAfterNow(closeSelectionsUtc);
      setIsBracketEnabled({ competition, isEnabled });
    }
  }, [
    bracketSetting,
    setIsBracketEnabled,
    competition,
    closeSelectionsUtc,
    openSelectionsUtc,
    isViewMode,
  ]);

  useEffect(() => {
    // Save initial selections for each competition in Store
    for (const userSelection of userSelections) {
      const userSelectionCompetition = userSelection.competition;

      setInitialSelectionsByCompetition({
        competition: userSelectionCompetition,
        data: userSelection.selectionMatches,
      });

      if (userSelection.competition === competition) {
        setTiebreakerValue({ competition, data: Number(userSelection.answer) });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userSelections, competition]);

  useEffect(() => {
    if (data?.matches?.length && data?.conferences?.length) {
      const conferencesWithRounds = createRoundsGridByConferences({
        matches: data?.matches,
        conferences: data?.conferences,
      });
      setConferences({ competition, data: conferencesWithRounds });
    }
  }, [data?.conferences, data?.matches, setConferences, competition]);

  useEffect(() => {
    // Set selected conference id on the first conference from the BE bracket
    const currentConferenceId = data?.conferences?.[0]?.conferenceId ?? null;
    if (
      !!currentConferenceId &&
      selectedConferenceId !== currentConferenceId &&
      data?.conferences?.length
    ) {
      setSelectedConferenceId({ competition, data: currentConferenceId });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.conferences, competition]);

  const isClickedRoundAllSelected = useMemo(
    () =>
      isPrevRoundAllSelected({
        conferences,
        lastFilledSlot,
        selectedConferenceId,
        selections: storeSelections,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      conferences,
      lastFilledSlot,
      selectedConferenceId,
      storeSelections,
      competition,
    ]
  );

  useEffect(() => {
    if (conferences.length && initialSelections.length) {
      fillMatchesByPredefinedSelections();
    }
  }, [
    data,
    conferences.length,
    fillMatchesByPredefinedSelections,
    initialSelections,
    competition,
  ]);

  useEffect(() => {
    if (!isDesktop && isClickedRoundAllSelected) {
      scrollToElement(
        `conference-${lastFilledSlot?.conferenceId}_round-${lastFilledSlot?.slot}`,
        `conference-${lastFilledSlot?.conferenceId}`
      );
    }
  }, [isClickedRoundAllSelected, isDesktop, lastFilledSlot]);

  const isMatchesExists = useMemo(() => !!data?.matches?.length, [data]);

  const isGameAwaitingStart = isDateAfterNow(openSelectionsUtc);

  if (isFetching || isGetSelectionsFetching) {
    return (
      <div className='flex justify-center items-center h-full min-h-[200px] w-full'>
        <Logo className='h-40 animate-ping' />
      </div>
    );
  }

  if (isGameAwaitingStart) {
    return (
      <div className='relative md:shadow-lg md:w-full md:max-w-4xl md:mx-auto md:rounded-xl md:mt-6 md:mb-6'>
        <div className='max-w-xl mx-auto'>
          <BracketIsNotOpenYetMessage />
        </div>
      </div>
    );
  }

  if (!isMatchesExists) {
    return <NoMatchesFound />;
  }

  return (
    <BracketWithBanners bracketId={data?.bracketSetting.bracketId || ''}>
      {isViewMode && (
        <div className='flex items-center justify-center gap-2 px-4 py-2 bg-bracket-cell text-bracket-cell-content text-sm font-medium border-b border-bracket-cell'>
          <span>Viewing another user&apos;s bracket (read-only)</span>
        </div>
      )}

      <Diagram isViewMode={isViewMode} />

      {!isViewMode && <CongratsSavePicksModal bracketId={competition} />}
    </BracketWithBanners>
  );
};
