import { useEffect, useMemo } from 'react';

import { useGetSelectionsQuery } from '@/api/user-selections/getSelections.ts';

import { useToast } from '@/components/ui/use-toast.ts';

import { useModals } from '@/hooks/useModals.ts';

import { useAuthStore } from '@/store/zustand/useAuth.store';

type IUseUserSelections = {
  competition?: string;
};

export const useUserSelections = ({ competition }: IUseUserSelections = {}) => {
  const { clearAuth } = useAuthStore();

  const { data, isLoading, isFetching, isError, error, failureReason } =
    useGetSelectionsQuery({
      competition,
    });

  const { toast } = useToast();
  const { setIsLoginModalOpen } = useModals();

  useEffect(() => {
    const fr = failureReason as unknown as {
      status?: number;
      title?: string;
      message?: string;
    };

    if (fr?.status === 401) {
      toast({
        title: fr?.title ?? 'Something went wrong...',
        description: fr?.message ?? 'Please try again later',
        variant: 'destructive',
      });

      const timeout = setTimeout(() => {
        if (import.meta.env.DEV) return;
        clearAuth();
        setIsLoginModalOpen(true);
      }, 1000);

      return () => clearTimeout(timeout);
    }
    //   eslint-disable-next-line react-hooks/exhaustive-deps
  }, [failureReason, clearAuth, setIsLoginModalOpen, toast]);

  // Uses for Game state management
  const userSelections = useMemo(() => data?.userSelections ?? [], [data]);
  const userSelectionsInCompetition = userSelections.find(
    (us) => us.competition === competition
  );

  return {
    isGetSelectionsLoading: isLoading,
    isGetSelectionsFetching: isFetching,
    isGetSelectionsError: isError,
    getSelectionsError: error,
    isUserSelectionsExists: !!userSelectionsInCompetition,
    points: userSelectionsInCompetition?.points, // Uses for BracketScore
    userSelections, // Uses for BracketScore/PointsInfoButton
    userSelectionsInCompetition,
  };
};
