import { useEffect } from 'react';

import { Input } from '@/components/ui/input.tsx';

import { useBracketByCompetition } from '@/hooks/useBracketByCompetition.ts';

import { useMatchesStore } from '@/store/redux/hooks/useMatchesStore.hook.ts';
import { useGameStore } from '@/store/zustand/useGame.store.ts';

import { isExist } from '@/utils/common.util.ts';

export const TiebreakerInput = () => {
  const { tiebreakerValue, setTiebreakerValue } = useMatchesStore();
  const { userSelectionsInfo } = useBracketByCompetition();
  const { selectedCompetition: competition } = useGameStore();

  useEffect(() => {
    if (isExist(userSelectionsInfo?.answer)) {
      setTiebreakerValue({
        competition,
        data: Number(userSelectionsInfo?.answer),
      });
    }
  }, [competition, setTiebreakerValue, userSelectionsInfo?.answer]);

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTiebreakerValue({
      competition,
      data: Number(e.target.value),
    });
  };

  return (
    <Input
      type='number'
      min={0}
      className='my-4 text-lg font-bold pl-6 text-center border-2'
      onChange={onInputChange}
      value={String(tiebreakerValue)}
    />
  );
};
