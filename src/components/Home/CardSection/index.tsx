import { Card } from './Card';
import { useCardsData } from './useCardsData.ts';

export const CardsSection = () => {
  const cardsData = useCardsData();
  return (
    <div className='py-8 px-4 md:py-12 lg:px-8 max-w-[950px] mx-auto'>
      <div className=''>
        {/* Cards */}
        <div className='grid md:grid-cols-2 gap-8 justify-items-center'>
          {cardsData.map((card) => (
            <Card key={card.id} {...card} />
          ))}
        </div>
      </div>
    </div>
  );
};
