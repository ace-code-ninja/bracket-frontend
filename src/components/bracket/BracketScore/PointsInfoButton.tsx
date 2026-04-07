import { useState } from 'react';

import { useGetBracketQuery } from '@/api/brackets/getBracket';

import { ModalHeader } from '@/components/ModalHeader.tsx';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog.tsx';

import { useUserSelections } from '@/hooks/useUserSelections.ts';

import { useGameStore } from '@/store/zustand/useGame.store.ts';

export const PointsInfoButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { selectedCompetition: competition } = useGameStore();
  const { userSelections } = useUserSelections({ competition });
  const { data: bracket } = useGetBracketQuery(competition);
  const rounds = bracket?.rounds || [];
  const pointStats = userSelections?.[0]?.pointStats || [];

  const points: { label: string; value: number }[] = rounds.map((round) => ({
    label: round.name,
    value: pointStats
      .filter((item) => item.roundId === round.id)
      .reduce((acc, item) => acc + item.points, 0),
  }));

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger>
        <svg
          width='25'
          height='24'
          viewBox='0 0 25 24'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M12.25 2C6.73 2 2.25 6.48 2.25 12C2.25 17.52 6.73 22 12.25 22C17.77 22 22.25 17.52 22.25 12C22.25 6.48 17.77 2 12.25 2ZM13.25 17H11.25V11H13.25V17ZM13.25 9H11.25V7H13.25V9Z'
            fill='white'
          />
        </svg>
      </DialogTrigger>

      <DialogContent>
        <ModalHeader
          title='Points by rounds'
          description={`You can see your points by rounds for current bracket`}
        />

        {points.map((point) => (
          <div
            key={point.label}
            className='flex items-center justify-between gap-2 px-4'
          >
            <span>{point.label}</span>
            <span className='text-select'>{point.value}</span>
          </div>
        ))}
      </DialogContent>
    </Dialog>
  );
};
