import { isDateBeforeNow } from '@/utils/date.utils.ts';

import { CardProps } from '../types.ts';
import { ButtonsBlock } from './ButtonsBlock';
import { TimerContent } from './TimerContent';

export const Card = ({ ...card }: CardProps) => {
  const isSelectionsClosed = isDateBeforeNow(card?.closesAt);
  return (
    <div
      id={`card-${card.id}`}
      className={`rounded-2xl overflow-hidden shadow-xl w-full bg-lobby-card text-lobby-card-text ${card.backgroundClass} min-w-[300px] flex flex-col`}
    >
      {/* Image */}
      <div className='relative w-full h-[150px]'>
        {card.imageUrl && (
          <img
            src={card.imageUrl}
            alt={card.title}
            className='absolute inset-0 w-full h-full object-cover overflow-hidden'
          />
        )}
      </div>

      {/* Content */}
      <div className='p-4 space-y-3 text-center max-w-md flex flex-col flex-grow'>
        {/* Title */}
        <h2 className='heading-2'>{card.title}</h2>

        {/* Description */}
        <div className='h-10 flex items-center justify-center'>
          {!isSelectionsClosed && card.description && <p>{card.description}</p>}
        </div>

        {/* Spacer to push buttons and timer to bottom */}
        <div className='flex-grow' />

        {/* Timer */}
        <TimerContent
          openSelectionsUtc={card.opensAt}
          closeSelectionsUtc={card.closesAt}
        />

        {/* Buttons */}
        <div className='flex-shrink-0'>
          <ButtonsBlock
            competition={card.id}
            openSelectionsUtc={card.opensAt || ''}
            closeSelectionsUtc={card.closesAt || ''}
          />
        </div>
      </div>
    </div>
  );
};
